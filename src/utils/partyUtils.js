import allianceMap from '@/data/alliance_map.json';

export const getPartyClass = (partyName) => {
  if (!partyName) return '';
  // Sanitize party name for CSS class: replace non-alphanumeric with underscore
  return partyName.replace(/[^a-zA-Z0-9]/g, '_');
};

export const getAlliance = (partyName) => {
  if (!partyName) return 'Others';
  return allianceMap[partyName] || 'Others';
};

export const ALLIANCE_COLORS = {
  LDF: '#E4002B',
  UDF: '#19AAED',
  NDA: '#FF9933',
  Others: '#808080'
};
