import { DateCell } from '@/components/table/cell-components';
import { createAppColumnHelper } from '@/hooks/table';
import DropdownMenuCopyButton from '@/components/common/dropdown-menu-copy-button';
import DataTableColumnHeader from '@/components/table/data-table-column-header';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { destroy, edit } from '@/routes/uric-acid';
import type { UricAcid } from '@/types/application/exams/uric-acid';
import { lang } from '@erag/lang-sync-inertia/react';
import { Link, router } from '@inertiajs/react';
import { confirm } from '@inertiaui/modal-react';
import type { Column, ColumnDef } from '@/types/data-table';
import { format } from 'date-fns/format';
import { CalendarIcon, DeleteIcon, EditIcon, EllipsisIcon } from 'lucide-react';

function TableColumnHeader({ column, title }: Readonly<{ column: Column<UricAcid, unknown>; title: string }>) {
    return <DataTableColumnHeader column={column} title={title} />;
}

function UricAcidValueCell({ value }: Readonly<{ value: number }>) {
    const { __ } = lang();

    return `${value} ${__('uric_acid_pages.shared.unit')}`;
}

function ActionsCell({ uricAcid }: Readonly<{ uricAcid: UricAcid }>) {
    const { __, trans } = lang();

    const deleteRecord = async () => {
        const confirmed = await confirm({
            title: __('uric_acid_pages.index.table.delete_dialog.title'),
            description: __('uric_acid_pages.index.table.delete_dialog.description'),
            confirmText: __('uric_acid_pages.index.table.menu.delete'),
            cancelText: __('main.actions.cancel'),
            variant: 'destructive',
        });

        if (confirmed) {
            router.delete(destroy(uricAcid.id).url);
        }
    };

    const valuesToCopy = trans('uric_acid_pages.index.table.copy_values_content', {
        report_date: format(uricAcid.report_date, 'PPP'),
        uric_acid_level: uricAcid.uric_acid_level,
        unit: __('uric_acid_pages.shared.unit'),
        created_at: format(uricAcid.created_at, 'PPP p'),
    });

    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger
                render={
                    <Button
                        aria-label={__('uric_acid_pages.index.table.menu.open_label')}
                        variant="ghost"
                        className="flex size-8 p-0 aria-expanded:bg-muted"
                    >
                        <EllipsisIcon aria-hidden size={16} />
                    </Button>
                }
            />
            <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>{__('uric_acid_pages.index.table.menu.copy_fields')}</DropdownMenuLabel>
                    <DropdownMenuCopyButton content={valuesToCopy}>
                        {__('uric_acid_pages.index.table.menu.copy_values')}
                    </DropdownMenuCopyButton>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuLabel>{__('uric_acid_pages.index.table.menu.actions')}</DropdownMenuLabel>
                    <DropdownMenuItem
                        nativeButton
                        render={
                            <Link className="block w-full" href={edit(uricAcid.id)} as="button">
                                <EditIcon aria-hidden size={14} /> {__('uric_acid_pages.index.table.menu.edit')}
                            </Link>
                        }
                    />
                    <DropdownMenuItem variant="destructive" onClick={deleteRecord}>
                        <DeleteIcon aria-hidden size={14} /> {__('uric_acid_pages.index.table.menu.delete')}
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export function useUricAcidColumns(): ColumnDef<UricAcid>[] {
    const { __ } = lang();

    return createAppColumnHelper<UricAcid>().columns([
        {
            accessorKey: 'id',
            meta: { label: __('uric_acid_pages.index.table.columns.id'), variant: 'number' },
            header: ({ column }) => (
                <TableColumnHeader column={column} title={__('uric_acid_pages.index.table.columns.id')} />
            ),
            enableSorting: true,
            enableHiding: false,
            size: 40,
        },
        {
            accessorKey: 'report_date',
            header: ({ column }) => (
                <TableColumnHeader column={column} title={__('uric_acid_pages.index.table.columns.report_date')} />
            ),
            cell: DateCell,
            meta: {
                label: __('uric_acid_pages.index.table.columns.report_date'),
                variant: 'date',
                icon: CalendarIcon,
            },
            enableSorting: true,
        },
        {
            accessorKey: 'uric_acid_level',
            header: ({ column }) => (
                <TableColumnHeader column={column} title={__('uric_acid_pages.index.table.columns.uric_acid_level')} />
            ),
            cell: ({ row }) => <UricAcidValueCell value={row.original.uric_acid_level} />,
            meta: {
                label: __('uric_acid_pages.index.table.columns.uric_acid_level'),
                variant: 'number',
            },
            enableSorting: true,
        },
        {
            accessorKey: 'created_at',
            header: ({ column }) => (
                <TableColumnHeader column={column} title={__('uric_acid_pages.index.table.columns.created_at')} />
            ),
            cell: ({ row }) => format(row.original.created_at, 'PPpp'),
            meta: {
                label: __('uric_acid_pages.index.table.columns.created_at'),
                variant: 'date',
                icon: CalendarIcon,
            },
            enableSorting: true,
        },
        {
            id: 'actions',
            cell: ({ row }) => <ActionsCell uricAcid={row.original} />,
            size: 40,
            enableHiding: false,
        },
    ]);
}
