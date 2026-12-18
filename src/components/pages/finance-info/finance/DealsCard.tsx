import React, { useState } from "react";
import { enqueueSnackbar } from "notistack";
import ConfirmModal from "@/components/elements/ConfirmModal";
import { Deal, DealInput, DealStage, TeamMember } from "../data";
import { DEAL_STAGES } from "../constants";
import { cx, fmtMln, sumBy } from "../utils";
import { ProgressBar } from "../shared/ui";
import { TrashIcon, WalletIcon } from "../shared/icons";
import { isOpenDeal } from "./calc";

interface Props {
  deals: Deal[];
  team: TeamMember[];
  onAdd: (deal: DealInput) => Promise<unknown>;
  onUpdate: (id: string, patch: Partial<DealInput>) => void;
  onDelete: (id: string) => Promise<unknown>;
}

const dealWord = (n: number) => {
  const d = n % 10, h = n % 100;
  return d === 1 && h !== 11 ? "сделка" : d >= 2 && d <= 4 && (h < 12 || h > 14) ? "сделки" : "сделок";
};

const stageTitle = (k: DealStage) => DEAL_STAGES.find((s) => s.k === k)?.title ?? k;

/** Sales funnel of the object: summary like the sales plan, an add form and the deals list. */
export default function DealsCard({ deals, team, onAdd, onUpdate, onDelete }: Props) {
  const [toDelete, setToDelete] = useState<Deal | null>(null);
  const managers = team.filter((m) => m.type === "staff");

  const open = deals.filter(isOpenDeal);
  const won = deals.filter((d) => d.stage === "won");
  const closed = won.length + deals.filter((d) => d.stage === "lost").length;
  const conversion = closed ? Math.round((won.length / closed) * 100) : 0;
  const byStage = DEAL_STAGES.map((s) => ({ ...s, count: deals.filter((d) => d.stage === s.k).length })).filter((s) => s.count);
  const managerName = (id: string | null) => team.find((m) => m.id === id)?.name ?? "—";

  return (
    <div className="fn-card sales-plan deals-card">
      <div className="fn-h"><span className="fn-h-icon"><WalletIcon /></span><span>Сделки · воронка продаж</span></div>
      <div className="sales-plan-body">
        <div>
          <div className="sales-plan-text">В воронке</div>
          <div className="sales-plan-need">
            <div className="fn-big" style={{ color: "var(--blue)" }}>{open.length}</div>
            <div className="sales-plan-unit">{dealWord(open.length)}</div>
          </div>
          <div className="sales-plan-text">
            на сумму <b>{fmtMln(sumBy(open, (d) => d.amount))}</b> · выиграно <b>{fmtMln(sumBy(won, (d) => d.amount))}</b>
          </div>
        </div>
        <div className="sales-plan-progress">
          <div className="sales-plan-progress-head">
            <span>Выиграно: <b>{won.length}</b> из {closed} закрытых</span>
            <b style={{ color: "var(--green)" }}>{closed ? `Конверсия ${conversion}%` : "Закрытых сделок пока нет"}</b>
          </div>
          <ProgressBar value={conversion} color="var(--green)" height={12} />
          <div className="fn-footnote">
            {byStage.length ? "По этапам: " + byStage.map((s) => `${s.title.toLowerCase()} ${s.count}`).join(" · ") : "Сделок пока нет"}
          </div>
        </div>
      </div>

      <AddDealForm managers={managers} onAdd={onAdd} />

      {!!deals.length && (
        <div className="table-scroll deals-table">
          <table className="tt-table">
            <thead>
              <tr><th>Клиент</th><th>Менеджер</th><th>Сумма</th><th>Этап</th><th /></tr>
            </thead>
            <tbody>
              {deals.map((d) => (
                <tr key={d.id}>
                  <td>
                    <div className="cell-title">{d.clientName || "Без имени"}</div>
                    {d.phone && <div className="cell-sub">{d.phone}</div>}
                  </td>
                  <td>
                    <select className="deal-select" value={d.manager ?? ""} onChange={(e) => onUpdate(d.id, { manager: e.target.value || null })}>
                      <option value="">— Не назначен —</option>
                      {managers.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                      {d.manager && !managers.some((m) => m.id === d.manager) && <option value={d.manager}>{managerName(d.manager)}</option>}
                    </select>
                  </td>
                  <td className="tt-nowrap">{fmtMln(d.amount)} ₸</td>
                  <td>
                    <select
                      className={cx("deal-select", "tt-status", "tone-" + (DEAL_STAGES.find((s) => s.k === d.stage)?.tone ?? "muted"))}
                      value={d.stage}
                      onChange={(e) => onUpdate(d.id, { stage: e.target.value as DealStage })}
                    >
                      {DEAL_STAGES.map((s) => <option key={s.k} value={s.k}>{s.title}</option>)}
                    </select>
                  </td>
                  <td>
                    <button className="st-icon-btn danger" title="Удалить" onClick={() => setToDelete(d)}><TrashIcon /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        open={!!toDelete}
        question="Удалить сделку?"
        description={toDelete ? `${toDelete.clientName || "Без имени"} · ${fmtMln(toDelete.amount)} ₸ · ${stageTitle(toDelete.stage)}` : ""}
        handleClose={() => setToDelete(null)}
        handleConfirm={async () => {
          const deal = toDelete;
          setToDelete(null);
          if (deal && (await onDelete(deal.id))) enqueueSnackbar("Сделка удалена", { variant: "success" });
        }}
      />
    </div>
  );
}

/** Collapsible "add deal" row, laid out like the sales plan assumptions. */
function AddDealForm({ managers, onAdd }: { managers: TeamMember[]; onAdd: Props["onAdd"] }) {
  const defaultManager = (managers.find((m) => m.sales) ?? managers[0])?.id ?? "";
  const [clientName, setClientName] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [stage, setStage] = useState<DealStage>("new");
  const [manager, setManager] = useState(defaultManager);
  const [tried, setTried] = useState(false);
  const [saving, setSaving] = useState(false);

  const amountMln = Math.max(+amount || 0, 0);
  const amountErr = tried && amountMln <= 0 ? "Укажите сумму сделки" : "";

  const save = async () => {
    setTried(true);
    if (amountMln <= 0 || saving) return;
    setSaving(true);
    const saved = await onAdd({
      clientName: clientName.trim(),
      phone: phone.trim(),
      amount: Math.round(amountMln * 1e6),
      stage,
      manager: manager || null,
      description: "",
    });
    setSaving(false);
    if (!saved) return;
    enqueueSnackbar(`Сделка на ${amountMln.toLocaleString("ru")} млн ₸ добавлена`, { variant: "success" });
    setClientName("");
    setPhone("");
    setAmount("");
    setStage("new");
    setTried(false);
  };

  return (
    <details className="fn-det">
      <summary>Добавить сделку (клиент, сумма, этап, менеджер)</summary>
      <div className="fn-inputs">
        <div className="row">
          <label>Клиент</label>
          <input value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Имя клиента" />
        </div>
        <div className="row">
          <label>Телефон</label>
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+996 ..." />
        </div>
        <div className="row">
          <label>Сумма, млн ₸</label>
          <input
            type="number"
            min={0}
            step="any"
            className={cx(amountErr && "invalid")}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
          />
          {amountErr && <div className="fn-error">{amountErr}</div>}
        </div>
        <div className="row">
          <label>Этап</label>
          <select value={stage} onChange={(e) => setStage(e.target.value as DealStage)}>
            {DEAL_STAGES.map((s) => <option key={s.k} value={s.k}>{s.title}</option>)}
          </select>
        </div>
        <div className="row">
          <label>Менеджер</label>
          <select value={manager} onChange={(e) => setManager(e.target.value)}>
            <option value="">— Не назначен —</option>
            {managers.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
      </div>
      <div className="deals-add-actions">
        <button className="btn-sm btn-primary" onClick={save} disabled={saving}>{saving ? "Сохранение…" : "Добавить сделку"}</button>
      </div>
    </details>
  );
}
