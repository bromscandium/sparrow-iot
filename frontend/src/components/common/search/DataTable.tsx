'use client';

import { ReactNode } from 'react';
import {
    Card,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from '@mui/material';

export interface Column<T> {
    id: string;
    label: string;
    align?: 'left' | 'center' | 'right';
    render: (item: T) => ReactNode;
}

interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    keyExtractor: (item: T) => string | number;
    emptyMessage?: string;
    searchQuery?: string;
}

export function DataTable<T>({
    columns,
    data,
    keyExtractor,
    emptyMessage = 'No data found.',
    searchQuery,
}: DataTableProps<T>) {
    return (
        <Card>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            {columns.map((column) => (
                                <TableCell key={column.id} align={column.align || 'left'}>
                                    {column.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={columns.length} align="center" sx={{ border: 'none' }}>
                                    <Typography color="text.secondary" py={3}>
                                        {searchQuery ? `No results matching "${searchQuery}".` : emptyMessage}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            data.map((item) => (
                                <TableRow key={keyExtractor(item)} hover>
                                    {columns.map((column) => (
                                        <TableCell key={column.id} align={column.align || 'left'} sx={{ border: 'none' }}>
                                            {column.render(item)}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Card>
    );
}
