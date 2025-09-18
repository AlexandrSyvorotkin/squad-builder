export type BuildUp =
  | '4-4-2'
  | '4-2-3-1'
  | '4-4-1-1'
  | '4-1-2-1-2'
  | '4-3-3'
  | '4-3-2-1'
  | '4-1-3-2'
  | '3-4-3'
  | '4-2-1-3'
  | '5-3-2'
  | '5-4-1'
  | '4-5-1'
  | '4-6-0';

// Тип для позиций игроков
export type Position =
  // Защитники
  | 'LB'  // Left Back
  | 'RB'  // Right Back
  | 'CB'  // Center Back
  | 'LCB' // Left Center Back
  | 'RCB' // Right Center Back
  | 'LWB' // Left Wing Back
  | 'RWB' // Right Wing Back
  
  // Полузащитники
  | 'CDM' // Central Defensive Midfielder
  | 'CM'  // Central Midfielder
  | 'LCM' // Left Central Midfielder
  | 'RCM' // Right Central Midfielder
  | 'CAM' // Central Attacking Midfielder
  | 'LM'  // Left Midfielder
  | 'RM'  // Right Midfielder
  | 'LW'  // Left Winger
  | 'RW'  // Right Winger
  
  // Нападающие
  | 'ST'  // Striker
  | 'CF'  // Center Forward
  | 'LS'  // Left Striker
  | 'RS'  // Right Striker
  
  // Вратарь
  | 'GK'; // Goalkeeper
