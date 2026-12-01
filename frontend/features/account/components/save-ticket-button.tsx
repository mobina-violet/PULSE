
"use client";

import Link from "next/link";
import { Bookmark, Check } from "lucide-react";

import {
  useAccountStore,
  useAccountReady,
  type DemoTicket,
} from "../store/account-store";

type SaveTicketButtonProps = {
  ticket: DemoTicket;
};

export function SaveTicketButton({
  ticket,
}: SaveTicketButtonProps) {

  const ready = useAccountReady();

  const addTicket = useAccountStore(
    (state) => state.addTicket,
  );

  const isSaved = useAccountStore(
    (state) =>
      state.tickets.some(
        (item) => item.id === ticket.id,
      ),
  );

  return (
    <div className="mt-6 space-y-3">

      <button
        type="button"
        disabled={!ready || isSaved}
        onClick={() => addTicket(ticket)}
        className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full border border-secondary/40 bg-secondary/5 px-5 font-bold text-secondary transition-colors hover:bg-secondary/15 disabled:opacity-70"
      >
        {ready && isSaved ? (
          <>
            <Check size={20} aria-hidden="true" />
            بلیت به فهرست من اضافه شد
          </>
        ) : (
          <>
            <Bookmark size={20} aria-hidden="true" />
            ذخیره بلیت در حساب من
          </>
        )}
      </button>

      {ready && isSaved && (
        <Link
          href="/account"
          className="block text-center text-sm font-medium text-primary"
        >
          مشاهده بلیت‌های من
        </Link>
      )}

      <p className="text-center text-xs leading-6 text-muted">
        بلیت آزمایشی در همین مرورگر نگهداری می‌شود.
        برای مشاهده آن در داشبورد وارد حساب نمایشی شو.
      </p>

    </div>
  );
}
