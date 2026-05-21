import { StyleSheet } from 'react-native';

const screenStyles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#d1fae5',
  },
  cardTag: {
    color: '#15803d',
    fontWeight: '700',
    fontSize: 12,
    marginBottom: 8,
  },
  cardTitle: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  cardText: {
    color: '#334155',
    fontSize: 14,
    lineHeight: 21,
  },
  cardHighlight: {
    color: '#166534',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 8,
  },
  table: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#d1fae5',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#166534',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  tableHeaderText: {
    color: '#f8fafc',
    fontWeight: '800',
    fontSize: 14,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#dcfce7',
  },
  tableRowLeader: {
    backgroundColor: '#f0fdf4',
  },
  tableCell: {
    color: '#0f172a',
    fontSize: 15,
    fontWeight: '600',
  },
  positionColumn: {
    width: 50,
  },
  teamColumn: {
    flex: 1,
  },
});

export default screenStyles;
