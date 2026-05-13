export type ChatMessageType = "text" | string;

export interface ChatFilePayload {
  id?: string;
  file?: string;
  name?: string;
  url?: string;
  [key: string]: unknown;
}

export interface MessageSendEvent {
  type: "message.send";
  content: string;
  message_type: ChatMessageType;
  files: ChatFilePayload[];
}

export interface MessageReadEvent {
  type: "message.read";
}

export interface TypingStartEvent {
  type: "typing.start";
}

export type ClientChatEvent =
  | MessageSendEvent
  | MessageReadEvent
  | TypingStartEvent;

export interface NewMessageEvent {
  type: "message.new";
  id: string;
  content: string;
  sender_id: string;
  message_type?: ChatMessageType;
  files?: ChatFilePayload[];
  [key: string]: unknown;
}

export interface ReadUpdateEvent {
  type: "message.read_update";
  user_id: string;
  [key: string]: unknown;
}

export interface TypingIndicatorEvent {
  type: "typing.indicator";
  user_id: string;
  user_name?: string;
  [key: string]: unknown;
}

export type ServerChatEvent =
  | NewMessageEvent
  | ReadUpdateEvent
  | TypingIndicatorEvent
  | Record<string, unknown>;

export interface ChatEventHandlers {
  onOpen?: () => void;
  onClose?: (event: CloseEvent) => void;
  onError?: (event: Event) => void;
  onEvent?: (event: ServerChatEvent) => void;
  onMessageNew?: (event: NewMessageEvent) => void;
  onReadUpdate?: (event: ReadUpdateEvent) => void;
  onTypingIndicator?: (event: TypingIndicatorEvent) => void;
}

export interface ConnectChatOptions extends ChatEventHandlers {
  token?: string;
}

class ChatService {
  private socket: WebSocket | null = null;
  private handlers: ChatEventHandlers = {};

  connect(conversationId: string, options: ConnectChatOptions = {}): WebSocket {
    this.close();

    this.handlers = {
      onOpen: options.onOpen,
      onClose: options.onClose,
      onError: options.onError,
      onEvent: options.onEvent,
      onMessageNew: options.onMessageNew,
      onReadUpdate: options.onReadUpdate,
      onTypingIndicator: options.onTypingIndicator,
    };

    const token = options.token ?? this.getStoredToken();
    const wsUrl = this.buildSocketUrl(conversationId, token);
    console.log("Connecting to chat socket at", wsUrl);
    this.socket = new WebSocket(wsUrl);

    this.socket.onopen = () => {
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

      switch (payload.type) {
        case "message.new":
          this.handlers.onMessageNew?.(payload as NewMessageEvent);
          break;
        case "message.read_update":
          this.handlers.onReadUpdate?.(payload as ReadUpdateEvent);
          break;
        case "typing.indicator":
          this.handlers.onTypingIndicator?.(payload as TypingIndicatorEvent);
          break;
      }
    };

    return this.socket;
  }

  close(code?: number, reason?: string): void {
    if (!this.socket) return;

    const socket = this.socket;
    this.socket = null;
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

  sendMessage(
    content: string,
    messageType: ChatMessageType = "text",
    files: ChatFilePayload[] = [],
  ): boolean {
    return this.send({
      type: "message.send",
      content,
      message_type: messageType,
      files,
    });
  }

  markAsRead(): boolean {
    return this.send({ type: "message.read" });
  }

  startTyping(): boolean {
    return this.send({ type: "typing.start" });
  }

  private send(event: ClientChatEvent): boolean {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) return false;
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

  private buildSocketUrl(conversationId: string, token: string): string {
    const base =
      process.env.NEXT_PUBLIC_API_URL ||
      (typeof window !== "undefined" ? window.location.origin : "");
    if (!base) {
      throw new Error("Unable to build chat socket URL: missing base URL.");
    }

    const url = new URL(base);
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    url.pathname = `/ws/chat/${conversationId}/`;

    if (token) {
      url.searchParams.set("token", token);
    }

    return url.toString();
  }
}

export const chatService = new ChatService();
export default ChatService;
