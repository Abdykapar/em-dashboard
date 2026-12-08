"use client";

import React, { useState } from "react";
import { TeamMember } from "../data";
import { Segmented } from "../shared/ui";
import FiDialog, { FormFooter } from "./FiDialog";
import { ColorDots, Field, TEAM_COLORS, fieldClass, num } from "./fields";

const TYPES: [TeamMember["type"], string][] = [["staff", "👤 Сотрудник"], ["contractor", "🔧 Подрядчик"]];

const ROLES = ["Руководитель проекта", "Прораб", "Снабженец", "Бухгалтер", "Инженер ПТО", "Менеджер продаж"];

export type MemberInput = Omit<TeamMember, "id" | "ava">;

export default function TeamMemberForm({ open, onClose, member, defaultColor, onSave }: {
  open: boolean; onClose: () => void; member?: TeamMember | null; defaultColor: string; onSave: (m: MemberInput) => void;
}) {
  const [type, setType] = useState<TeamMember["type"]>(member?.type || "staff");
  const [name, setName] = useState(member?.name || "");
  const [role, setRole] = useState(member?.type === "staff" ? member.role : "");
  const [phone, setPhone] = useState(member?.phone || "");
  const [work, setWork] = useState(member?.work || "");
  const [contact, setContact] = useState(member?.contact || "");
  const [contract, setContract] = useState(member?.contract != null ? String(member.contract) : "");
  const [paid, setPaid] = useState(member?.paid != null ? String(member.paid) : "");
  const [sales, setSales] = useState(!!member?.sales);
  const [color, setColor] = useState(member?.color || defaultColor);
  const [tried, setTried] = useState(false);

  const isC = type === "contractor";
  const nameErr = tried && !name.trim() ? "Введите имя или название" : "";
  const paidErr = tried && isC && num(paid) > num(contract) && num(contract) > 0 ? "Оплачено больше суммы договора" : "";

  const save = () => {
    setTried(true);
    if (!name.trim() || paidErr) return;
    onSave({
      name: name.trim(),
      type,
      role: isC ? "Подрядчик" : role.trim() || "Сотрудник",
      phone: phone.trim(),
      color,
      sales: !isC && sales,
      ...(isC ? { work: work.trim(), contact: contact.trim(), contract: num(contract), paid: num(paid) } : {}),
    });
  };

  return (
    <FiDialog open={open} onClose={onClose} title={member ? "Изменить" : "Добавить человека"} subtitle="Сотрудник или подрядчик, который отвечает за задачи"
      footer={<FormFooter onCancel={onClose} onSubmit={save} submitLabel="Сохранить" />}>
      <div className="form-row">
        <Segmented className="stretch" options={TYPES} value={type} onChange={setType} />
      </div>
      <div className="form-row cols2">
        <Field label={isC ? "Название компании или ИП" : "Имя"} required error={nameErr}>
          <input autoFocus className={fieldClass("form-input", nameErr)} value={name} onChange={(e) => setName(e.target.value)} placeholder={isC ? "Например: СтройМонтаж" : "Например: Ерлан Бекболотов"} />
        </Field>
        {isC ? (
          <Field label="Вид работ">
            <input className="form-input" value={work} onChange={(e) => setWork(e.target.value)} placeholder="Кладка, электрика, кровля..." />
          </Field>
        ) : (
          <Field label="Должность">
            <input className="form-input" list="fi-roles" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Прораб, снабженец..." />
            <datalist id="fi-roles">{ROLES.map((r) => <option key={r} value={r} />)}</datalist>
          </Field>
        )}
      </div>
      <div className="form-row cols2">
        <Field label="Телефон">
          <input className="form-input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+996 ..." />
        </Field>
        {isC && (
          <Field label="Контактное лицо">
            <input className="form-input" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Имя" />
          </Field>
        )}
      </div>
      {isC && (
        <div className="form-row cols2">
          <Field label="Сумма договора, млн ₸">
            <input className="form-input" type="number" min={0} step="any" value={contract} onChange={(e) => setContract(e.target.value)} placeholder="0" />
          </Field>
          <Field label="Оплачено, млн ₸" error={paidErr}>
            <input className={fieldClass("form-input", paidErr)} type="number" min={0} step="any" value={paid} onChange={(e) => setPaid(e.target.value)} placeholder="0" />
          </Field>
        </div>
      )}
      {!isC && (
        <div className="form-row">
          <label className="form-check">
            <input type="checkbox" checked={sales} onChange={(e) => setSales(e.target.checked)} />
            Участвует в продажах (появится в целях менеджеров на вкладке «Финансы»)
          </label>
        </div>
      )}
      <Field label="Цвет">
        <ColorDots colors={TEAM_COLORS} value={color} onChange={setColor} />
      </Field>
    </FiDialog>
  );
}
