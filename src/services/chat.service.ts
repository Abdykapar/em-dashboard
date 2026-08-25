export interface ChatFilePayload {
  id?: string;
  file?: string;
  name?: string;
  url?: string;
  [key: string]: unknown;
}

export interface SubscribeEvent {
  type: "conversation.subscribe";
  conversation_id: string;
}

export interface UnsubscribeEvent {
  type: "conversation.unsubscribe";
  conversation_id: string;
}

export interface MessageSendEvent {
  type: "message.send";
  conversation_id: string;
  body: string;
  files: ChatFilePayload[];
  reply_to: string | null;
}

export interface ConversationReadEvent {
  type: "conversation.read";
  conversation_id: string;
}

export interface TypingEvent {
  type: "typing";
  conversation_id: string;
}

export type ClientChatEvent =
  | SubscribeEvent
  | UnsubscribeEvent
  | MessageSendEvent
  | ConversationReadEvent
  | TypingEvent;

export interface ChatUser {
  id: string | null;
  name: string;
  profile_picture: ChatFilePayload | null;
}

// Shared body of `message.created` and `conversation.updated` — the Message
// schema minus `is_read` (that depends on the viewer, so it's HTTP-only),
// plus conversation_id/conversation_kind/conversation_client_id.
export interface ChatMessagePayload {
  id: string;
  body: string;
  created: string;
  edited_at: string | null;
  files: ChatFilePayload[];
  is_edited: boolean;
  kind: "file" | "system" | "text";
  reply_to_id: string | null;
  sender: ChatUser;
  conversation_id: string;
  conversation_kind: "direct" | "group" | "support";
  conversation_client_id: string | null;
  [key: string]: unknown;
}

export interface SubscribedEvent {
  type: "conversation.subscribed";
  conversation_id: string;
}

export interface MessageCreatedEvent extends ChatMessagePayload {
  type: "message.created";
}

export interface ConversationUpdatedEvent extends ChatMessagePayload {
  type: "conversation.updated";
}

export interface ConversationReadReceiptEvent {
  type: "conversation.read";
  conversation_id: string;
  reader_id: string;
  read_at: string;
}

export interface TypingIndicatorEvent {
  type: "typing";
  conversation_id: string;
  user_id: string;
  user_name?: string;
}

export interface ChatErrorEvent {
  type: "error";
  detail: string;
}

export type ServerChatEvent =
  | SubscribedEvent
  | MessageCreatedEvent
  | ConversationUpdatedEvent
  | ConversationReadReceiptEvent
  | TypingIndicatorEvent
  | ChatErrorEvent
  | Record<string, unknown>;

export interface ChatEventHandlers {
  onOpen?: () => void;
  onClose?: (event: CloseEvent) => void;
  onError?: (event: Event) => void;
  onEvent?: (event: ServerChatEvent) => void;
  onSubscribed?: (event: SubscribedEvent) => void;
  onMessageCreated?: (event: MessageCreatedEvent) => void;
  onConversationUpdated?: (event: ConversationUpdatedEvent) => void;
  onConversationRead?: (event: ConversationReadReceiptEvent) => void;
  onTypingIndicator?: (event: TypingIndicatorEvent) => void;
  onChatError?: (event: ChatErrorEvent) => void;
}

export interface ConnectChatOptions extends ChatEventHandlers {
  token?: string;
}

class ChatService {
  private socket: WebSocket | null = null;
  private handlers: ChatEventHandlers = {};
  private pendingEvents: ClientChatEvent[] = [];
  private eventListeners: Array<(event: ServerChatEvent) => void> = [];

  // Independent of `connect()`'s single handler set — lets components like a
  // conversation list react to events (e.g. `conversation.updated`) without
  // overwriting whatever handlers the active chat window registered.
  onServerEvent(listener: (event: ServerChatEvent) => void): () => void {
    this.eventListeners.push(listener);
    return () => {
      this.eventListeners = this.eventListeners.filter((l) => l !== listener);
    };
  }

  connect(options: ConnectChatOptions = {}): WebSocket {
    this.handlers = {
      onOpen: options.onOpen,
      onClose: options.onClose,
      onError: options.onError,
      onEvent: options.onEvent,
      onSubscribed: options.onSubscribed,
      onMessageCreated: options.onMessageCreated,
      onConversationUpdated: options.onConversationUpdated,
      onConversationRead: options.onConversationRead,
      onTypingIndicator: options.onTypingIndicator,
      onChatError: options.onChatError,
    };

    if (
      this.socket &&
      (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING)
    ) {
      return this.socket;
    }

    const token = options.token ?? this.getStoredToken();
    const wsUrl = this.buildSocketUrl(token);
    console.log("Connecting to chat socket at", wsUrl);
    this.socket = new WebSocket(wsUrl);

    this.socket.onopen = () => {
      this.flushPending();
      this.handlers.onOpen?.();
    };

    this.socket.onclose = (event) => {
      this.handlers.onClose?.(event);
    };

    this.socket.onerror = (event) => {
      this.handlers.onError?.(event);
    };

    this.socket.onmessage = (event) => {
      const payload = this.parseEvent(event.data);
      if (!payload) return;

      this.handlers.onEvent?.(payload);
      this.eventListeners.forEach((listener) => listener(payload));

      switch (payload.type) {
        case "conversation.subscribed":
          this.handlers.onSubscribed?.(payload as SubscribedEvent);
          break;
        case "message.created":
          this.handlers.onMessageCreated?.(payload as MessageCreatedEvent);
          break;
        case "conversation.updated":
          this.handlers.onConversationUpdated?.(payload as ConversationUpdatedEvent);
          break;
        case "conversation.read":
          this.handlers.onConversationRead?.(payload as ConversationReadReceiptEvent);
          break;
        case "typing":
          this.handlers.onTypingIndicator?.(payload as TypingIndicatorEvent);
          break;
        case "error":
          this.handlers.onChatError?.(payload as ChatErrorEvent);
          break;
      }
    };

    return this.socket;
  }

  close(code?: number, reason?: string): void {
    if (!this.socket) return;

    const socket = this.socket;
    this.socket = null;
    this.pendingEvents = [];
    if (
      socket.readyState === WebSocket.OPEN ||
      socket.readyState === WebSocket.CONNECTING
    ) {
      socket.close(code, reason);
    }
  }

  isConnected(): boolean {
    return this.socket?.readyState === WebSocket.OPEN;
  }

  subscribe(conversationId: string): boolean {
    return this.send({ type: "conversation.subscribe", conversation_id: conversationId });
  }

  unsubscribe(conversationId: string): boolean {
    return this.send({ type: "conversation.unsubscribe", conversation_id: conversationId });
  }

  sendMessage(
    conversationId: string,
    body: string,
    files: ChatFilePayload[] = [],
    replyTo: string | null = null,
  ): boolean {
    return this.send({
      type: "message.send",
      conversation_id: conversationId,
      body,
      files,
      reply_to: replyTo,
    });
  }

  markAsRead(conversationId: string): boolean {
    return this.send({ type: "conversation.read", conversation_id: conversationId });
  }

  startTyping(conversationId: string): boolean {
    return this.send({ type: "typing", conversation_id: conversationId });
  }

  private flushPending(): void {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) return;
    const queued = this.pendingEvents;
    this.pendingEvents = [];
    queued.forEach((event) => this.socket?.send(JSON.stringify(event)));
  }

  private send(event: ClientChatEvent): boolean {
    if (!this.socket) return false;

    if (this.socket.readyState === WebSocket.CONNECTING) {
      this.pendingEvents.push(event);
      return true;
    }

    if (this.socket.readyState !== WebSocket.OPEN) return false;

    this.socket.send(JSON.stringify(event));
    return true;
  }

  private parseEvent(raw: unknown): ServerChatEvent | null {
    if (typeof raw !== "string") return null;

    try {
      return JSON.parse(raw) as ServerChatEvent;
    } catch {
      return null;
    }
  }

  private getStoredToken(): string {
    if (typeof window === "undefined") return "";

    try {
      const auth = localStorage.getItem("auth");
      if (!auth) return "";
      const parsed = JSON.parse(auth) as { token?: string };
      return parsed.token ?? "";
    } catch {
      return "";
    }
  }

  private buildSocketUrl(token: string): string {
    const base =
      process.env.NEXT_PUBLIC_API_URL ||
      (typeof window !== "undefined" ? window.location.origin : "");
    if (!base) {
      throw new Error("Unable to build chat socket URL: missing base URL.");
    }

    const url = new URL(base);
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    url.pathname = `/ws/chat/`;

    if (token) {
      url.searchParams.set("token", token);
    }

    return url.toString();
  }
}

export const chatService = new ChatService();
export default ChatService;
