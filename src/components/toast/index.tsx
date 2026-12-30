"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { IoAlert, IoCheckmark, IoInformation } from "react-icons/io5";
import { useAppDispatch, useAppSelector } from "@/redux";
import { notificationActions, Toast } from "@/redux/notification-slice";

const VISIBLE_FOR = 5000;
const EXIT_TIME = 200;

const styles = {
  success: { icon: IoCheckmark, chip: "bg-secondary-green-100 text-white" },
  info: {
    icon: IoInformation,
    chip: "bg-secondary-green-100/20 text-secondary-green-100",
  },
  error: { icon: IoAlert, chip: "bg-[#FF543E] text-white" },
};

const ToastCard = ({ toast }: { toast: Toast }) => {
  const dispatch = useAppDispatch();
  const [isPaused, setIsPaused] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const { icon: Icon, chip } = styles[toast.type];
  const { action } = toast;

  const close = useCallback(() => setIsLeaving(true), []);

  // Stay open while someone is reading or using the toast.
  useEffect(() => {
    if (isPaused || isLeaving) return;
    const timer = setTimeout(close, VISIBLE_FOR);
    return () => clearTimeout(timer);
  }, [isPaused, isLeaving, close]);

  useEffect(() => {
    if (!isLeaving) return;
    const timer = setTimeout(
      () => dispatch(notificationActions.dismissToast(toast.id)),
      EXIT_TIME
    );
    return () => clearTimeout(timer);
  }, [isLeaving, dispatch, toast.id]);

  const actionClass =
    "mt-1.5 inline-block text-sm font-medium text-secondary-green-100 underline underline-offset-4 hover:text-primary-black-100";

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className={`toast pointer-events-auto flex w-full items-center gap-4 rounded-[15px] border border-[#D9D9D9] bg-white p-3 text-primary-black-90 shadow-md ${
        isLeaving ? "toast-leaving" : ""
      }`}
    >
      {toast.image ? (
        <div className="relative h-16 w-16 shrink-0">
          <Image
            src={toast.image}
            alt=""
            fill={true}
            sizes="64px"
            className="rounded-[11px] bg-[#F4F4F2] object-cover"
          />
          <span
            className={`absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white ${chip}`}
          >
            <Icon aria-hidden className="text-sm" />
          </span>
        </div>
      ) : (
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] text-2xl ${chip}`}
        >
          <Icon aria-hidden />
        </span>
      )}

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold md:text-base">{toast.title}</p>
        {toast.message && (
          <p className="line-clamp-2 text-xs md:text-sm">{toast.message}</p>
        )}
        {action &&
          ("href" in action ? (
            <Link href={action.href} onClick={close} className={actionClass}>
              {action.label}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                dispatch(action.undo);
                close();
              }}
              disabled={isLeaving}
              className={actionClass}
            >
              {action.label}
            </button>
          ))}
      </div>

      <button
        type="button"
        aria-label="Dismiss message"
        onClick={close}
        className="self-start rounded-full p-1.5 text-lg text-primary-gray-90 hover:bg-secondary-green-100/10 hover:text-primary-black-100"
      >
        <IoMdClose aria-hidden />
      </button>
    </div>
  );
};

const Toaster = () => {
  const toasts = useAppSelector((state) => state.notification.toasts);
  // The reviews panel has its score at the top, so keep toasts off it.
  const isPanelOpen = useAppSelector(
    (state) => state.reviewsComponent.reviewsComponentState
  );

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-4 bottom-[calc(1rem+var(--bottom-bar,0px))] z-[10000001] flex flex-col gap-3 sm:left-auto sm:right-8 sm:w-[380px] ${
        isPanelOpen ? "sm:bottom-8" : "sm:bottom-auto sm:top-28"
      }`}
    >
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} />
      ))}
    </div>
  );
};

export default Toaster;
