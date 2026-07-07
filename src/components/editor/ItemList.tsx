"use client";

import type { ComponentType, ReactNode } from "react";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useM2ZControl, useM2ZEditMode } from "@/lib/m2z";
import { usePageContextOptional } from "@/context/PageContext";
import { getStringArrayAtPath } from "@/lib/snapshots/path";
import { ViewHtml } from "@/components/editor/ViewHtml";
import { toHtml } from "@/lib/html";
import { cn } from "@/lib/cn";

interface ItemListProps {
  path: string;
  columns?: 1 | 2;
  className?: string;
  listClassName?: string;
  itemClassName?: string;
  itemViewClassName?: string;
  renderMarker?: (index: number) => ReactNode;
  fallbackItems?: string[];
  minItems?: number;
  maxItems?: number;
  placeholder?: string;
  addLabel?: string;
}

type EditableItemListComponent = ComponentType<{
  items: string[];
  mode?: "edit" | "view";
  onItemsChange?: (items: string[]) => void;
  columns?: 1 | 2;
  className?: string;
  listClassName?: string;
  itemClassName?: string;
  itemViewClassName?: string;
  renderMarker?: (index: number) => ReactNode;
  addLabel?: string;
  minItems?: number;
  maxItems?: number;
  placeholder?: string;
}>;

function normalizeItems(value: unknown, fallback: string[]): string[] {
  if (Array.isArray(value) && value.length > 0) {
    return value.map((item) => (typeof item === "string" ? item : ""));
  }
  return fallback.map((item) => toHtml(item));
}

function ItemListView({
  items,
  columns = 1,
  listClassName,
  itemClassName,
  itemViewClassName,
  renderMarker,
}: Pick<
  ItemListProps,
  "columns" | "listClassName" | "itemClassName" | "itemViewClassName" | "renderMarker"
> & { items: string[] }) {
  return (
    <ul
      className={cn(
        "list-none p-0 m-0",
        columns === 2 && "grid grid-cols-1 gap-y-4 gap-x-8 sm:grid-cols-2",
        listClassName,
      )}
    >
      {items.map((item, index) => (
        <li key={index} className={cn("flex items-start gap-3", itemClassName)}>
          {renderMarker?.(index)}
          <ViewHtml content={item} className={cn("block", itemViewClassName)} />
        </li>
      ))}
    </ul>
  );
}

function ItemListEdit({
  path,
  items,
  columns = 1,
  className,
  listClassName,
  itemClassName,
  itemViewClassName,
  renderMarker,
  minItems = 1,
  maxItems = 24,
  placeholder,
  addLabel,
}: ItemListProps & { items: string[] }) {
  const control = useM2ZControl() as { EditableItemList?: EditableItemListComponent };
  const EditableItemList = control.EditableItemList;
  const mode = useM2ZEditMode();
  const ctx = usePageContextOptional();

  const onItemsChange = ctx
    ? (next: string[]) => ctx.setPathValue(path, next)
    : undefined;

  if (!EditableItemList) {
    return (
      <ItemListView
        items={items}
        columns={columns}
        listClassName={listClassName}
        itemClassName={itemClassName}
        itemViewClassName={itemViewClassName}
        renderMarker={renderMarker}
      />
    );
  }

  return (
    <EditableItemList
      mode={mode}
      items={items}
      onItemsChange={onItemsChange}
      columns={columns}
      className={className}
      listClassName={listClassName}
      itemClassName={itemClassName}
      itemViewClassName={cn("block", itemViewClassName)}
      renderMarker={renderMarker}
      minItems={minItems}
      maxItems={maxItems}
      placeholder={placeholder}
      addLabel={addLabel}
    />
  );
}

/** Lista editável com adicionar/remover itens — snapshot via path no PageContext. */
export function ItemList(props: ItemListProps) {
  const editSession = useEditSessionActive();
  const ctx = usePageContextOptional();

  const items = normalizeItems(
    ctx ? getStringArrayAtPath(ctx.state, props.path) : undefined,
    props.fallbackItems ?? [],
  );

  if (!editSession) {
    return (
      <ItemListView
        items={items}
        columns={props.columns}
        listClassName={props.listClassName}
        itemClassName={props.itemClassName}
        itemViewClassName={props.itemViewClassName}
        renderMarker={props.renderMarker}
      />
    );
  }

  return <ItemListEdit {...props} items={items} />;
}
