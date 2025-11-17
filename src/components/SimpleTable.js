import React from 'react';
import { StyleSheet } from 'react-native';
import { DataTable } from 'react-native-paper';

import { palette } from '../styles/globalStyles';

/**
 * react-native-paper DataTable을 활용한 표 컴포넌트.
 * - columns: [{ key, label, flex? }]
 * - data: [{ [columnKey]: value }]
 */
export default function SimpleTable({ columns, data }) {
  if (!columns?.length) {
    return null;
  }

  return (
    <DataTable style={styles.tableContainer}>
      <DataTable.Header>
        {columns.map((column) => (
          <DataTable.Title
            key={column.key}
            style={[styles.tableColumn, column.flex && { flex: column.flex }]}
            textStyle={styles.tableHeaderText}
          >
            {column.label}
          </DataTable.Title>
        ))}
      </DataTable.Header>

      {data?.map((row, rowIndex) => (
        <DataTable.Row key={row.id ?? rowIndex}>
          {columns.map((column) => (
            <DataTable.Cell
              key={column.key}
              style={[styles.tableColumn, column.flex && { flex: column.flex }]}
              textStyle={styles.tableCellText}
            >
              {row[column.key] ?? '-'}
            </DataTable.Cell>
          ))}
        </DataTable.Row>
      ))}
    </DataTable>
  );
}

const styles = StyleSheet.create({
  tableContainer: {
    width: '100%',
    backgroundColor: palette.surface,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 0,
  },
  tableColumn: {
    flex: 1,
  },
  tableHeaderText: {
    fontSize: 14,
    fontWeight: '700',
    color: palette.textPrimary,
  },
  tableCellText: {
    fontSize: 14,
    color: palette.textSecondary,
  },
});
