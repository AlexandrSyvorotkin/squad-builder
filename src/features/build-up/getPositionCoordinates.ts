export type Position = 
  | 'GK'  // Вратарь
  | 'LB'  // Левый защитник
  | 'LCB' // Левый центральный защитник
  | 'RCB' // Правый центральный защитник
  | 'RB'  // Правый защитник
  | 'LM'  // Левый полузащитник
  | 'LCM' // Левый центральный полузащитник
  | 'RCM' // Правый центральный полузащитник
  | 'RM'  // Правый полузащитник
  | 'LS'  // Левый нападающий
  | 'RS'  // Правый нападающий

interface Coordinates {
  left: number;
  bottom: number;
}


export const getPositionCoordinates = (position: Position): Coordinates => {
  switch (position) {
    // Вратарь
    case 'GK':
      return { left: 50, bottom: 5 }
    
    // Защитники
    case 'LB':
      return { left: 15, bottom: 20 }
    case 'LCB':
      return { left: 35, bottom: 20 }
    case 'RCB':
      return { left: 65, bottom: 20 }
    case 'RB':
      return { left: 85, bottom: 20 }
    
    // Полузащитники
    case 'LM':
      return { left: 15, bottom: 45 }
    case 'LCM':
      return { left: 35, bottom: 45 }
    case 'RCM':
      return { left: 65, bottom: 45 }
    case 'RM':
      return { left: 85, bottom: 45 }
    
    // Нападающие
    case 'LS':
      return { left: 35, bottom: 75 }
    case 'RS':
      return { left: 65, bottom: 75 }
      
    default:
      throw new Error(`Position ${position} not supported`)
  }
}
