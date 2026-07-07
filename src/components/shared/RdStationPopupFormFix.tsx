"use client";

import { useEffect } from "react";

const PHONE_ROW_CLASS = "rd-phone-row";
const STYLE_ID = "rd-phone-row-overrides";

const PHONE_ROW_CSS = `
  .rdstation-popup-js-form-identifier .rd-phone-row {
    display: flex !important;
    flex-flow: row nowrap !important;
    align-items: center !important;
    gap: 10px !important;
    width: 100% !important;
    margin: 0 0 10px !important;
    clear: both !important;
    position: relative !important;
  }

  .rdstation-popup-js-form-identifier .bricks-form__field:has(.rd-phone-row) > label,
  .rdstation-popup-js-form-identifier .bricks-form__field:has(.rd-phone-row) > .bricks-form__label,
  .rdstation-popup-js-form-identifier .rd-form-field:has(.rd-phone-row) > label {
    display: block !important;
    width: 100% !important;
    margin-bottom: 6px !important;
  }

  .rdstation-popup-js-form-identifier .rd-phone-row .choices {
    position: relative !important;
    inset: auto !important;
    top: auto !important;
    left: auto !important;
    right: auto !important;
    bottom: auto !important;
    float: none !important;
    flex: 0 0 96px !important;
    width: 96px !important;
    min-width: 96px !important;
    max-width: 96px !important;
    margin: 0 !important;
    z-index: 3 !important;
  }

  .rdstation-popup-js-form-identifier .rd-phone-row .choices__inner {
    min-height: 45px !important;
    height: 45px !important;
    display: flex !important;
    align-items: center !important;
    padding: 0 8px !important;
    margin: 0 !important;
    border-radius: 12px !important;
    border: 1px solid #e2e8f0 !important;
    background-color: #f8fafc !important;
    box-sizing: border-box !important;
  }

  .rdstation-popup-js-form-identifier .rd-phone-row input[type="tel"],
  .rdstation-popup-js-form-identifier .rd-phone-row input[name="personal_phone"] {
    flex: 1 1 0% !important;
    width: 1% !important;
    min-width: 0 !important;
    max-width: none !important;
    height: 45px !important;
    margin: 0 !important;
    padding: 0 14px !important;
    display: block !important;
    position: relative !important;
    top: auto !important;
    left: auto !important;
    transform: none !important;
    float: none !important;
    border-radius: 12px !important;
    border: 1px solid #e2e8f0 !important;
    background-color: #f8fafc !important;
    font-size: 14px !important;
    color: #334155 !important;
    box-sizing: border-box !important;
  }

  .rdstation-popup-js-form-identifier .rd-phone-row .choices__list--dropdown {
    z-index: 1000001 !important;
  }
`;

function ensureOverrideStyles() {
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
  }
  style.textContent = PHONE_ROW_CSS;
  document.head.appendChild(style);
}

function ensurePhoneRow(field: HTMLElement, choices: HTMLElement, input: HTMLInputElement) {
  let row = choices.closest<HTMLElement>(`.${PHONE_ROW_CLASS}`);

  if (!row) {
    const sharedParent =
      choices.parentElement instanceof HTMLElement &&
      choices.parentElement === input.parentElement &&
      choices.parentElement !== field
        ? choices.parentElement
        : null;

    if (sharedParent) {
      row = sharedParent;
      row.classList.add(PHONE_ROW_CLASS);
    } else {
      row = document.createElement("div");
      row.className = PHONE_ROW_CLASS;
      field.insertBefore(row, choices);
    }
  }

  if (choices.parentElement !== row) row.insertBefore(choices, row.firstChild);
  if (input.parentElement !== row) row.appendChild(input);

  return row;
}

function fixPhoneFieldLayout(root: ParentNode) {
  root.querySelectorAll<HTMLElement>(".rdstation-popup-js-form-identifier .choices").forEach((choices) => {
    const field = choices.closest<HTMLElement>(".bricks-form__field, .rd-form-field, .field");
    if (!field) return;

    const input = field.querySelector<HTMLInputElement>(
      'input[type="tel"], input[name="personal_phone"]',
    );
    if (!input) return;

    ensurePhoneRow(field, choices, input);
  });
}

function applyPopupFormFixes() {
  ensureOverrideStyles();
  fixPhoneFieldLayout(document);
}

export function RdStationPopupFormFix() {
  useEffect(() => {
    applyPopupFormFixes();

    const observer = new MutationObserver(() => applyPopupFormFixes());
    observer.observe(document.body, { childList: true, subtree: true });

    const interval = window.setInterval(applyPopupFormFixes, 800);

    return () => {
      observer.disconnect();
      window.clearInterval(interval);
    };
  }, []);

  return null;
}
