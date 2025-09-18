import './App.css'
import { BuildUp } from '@/features/build-up/build-up'
import { Field } from '@/shared/field'
import { SelectTeam } from './features/build-up/select-team'
import { SelectBuildUp } from './features/build-up/select-build-up'

import buildUps from './formations.json'
import teamMock from './team_mock.json'

import { useState } from 'react'
import { Switch } from './shared/ui/switch'
import { Toggle } from './shared/ui/toggle'
import { ZoneOverlay } from './features/zone-overlay/zone-overlay'
import { Button } from './shared/ui/button'
import { SizeControls } from './features/zise-controls'

const FIELD_LIMITS = {
  minWidth: 200,
  maxWidth: 1200,
  minHeight: 400,
  maxHeight: 1400,
  step: 200,
  defaultWidth: 600,
  defaultHeight: 800,
  orientation: 'vertical'
} as const;


function App() {

  const [fieldParameters, setFieldParameters] = useState<{ width: number; height: number }>({
    width: FIELD_LIMITS.defaultWidth,
    height: FIELD_LIMITS.defaultHeight,
  })
  const [orientation, setOrientation] = useState<'vertical' | 'horizontal'>(FIELD_LIMITS.orientation)

  const teams = Object.keys(teamMock)
  const [zoneOverlay, setZoneOverlay] = useState(true)

  const fieldOrientation = orientation === 'horizontal' ? 'rotate-180' : ''

  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      <div className='w-1/2 flex justify-between items-center'>
        <SelectTeam teams={teams} />
        <Toggle onClick={() => setZoneOverlay(!zoneOverlay)}>Zone overlay</Toggle>
        <SelectBuildUp buildUps={buildUps} />
      </div>
      <div className={`relative transition-transform duration-500 ease-in-out ${fieldOrientation}`}>
        <Field fieldHeight={fieldParameters.height} fieldWidth={fieldParameters.width} />
        {zoneOverlay && <ZoneOverlay />}
        <BuildUp orientation={orientation} />
      </div>
      <SizeControls
        onAddSize={() => setFieldParameters(prev => ({
          width: Math.min(FIELD_LIMITS.maxWidth, prev.width + FIELD_LIMITS.step),
          height: Math.min(FIELD_LIMITS.maxHeight, prev.height + FIELD_LIMITS.step),
        }))}
        onSubtractSize={() => setFieldParameters(prev => ({
          width: Math.max(FIELD_LIMITS.minWidth, prev.width - FIELD_LIMITS.step),
          height: Math.max(FIELD_LIMITS.minHeight, prev.height - FIELD_LIMITS.step),
        }))}
        onResetSize={() => setFieldParameters({
          width: FIELD_LIMITS.defaultWidth,
          height: FIELD_LIMITS.defaultHeight,
        })}
        onSwitchHorizontal={() => setOrientation('horizontal')}
        onSwitchVertical={() => setOrientation('vertical')}
        disabledAdd={fieldParameters.width === FIELD_LIMITS.maxWidth || fieldParameters.height === FIELD_LIMITS.maxHeight}
        disabledSubtract={fieldParameters.width === FIELD_LIMITS.minWidth || fieldParameters.height === FIELD_LIMITS.minHeight}
        disabledSwitchHorizontal={orientation === 'horizontal'}
        disabledSwitchVertical={orientation === 'vertical'}
      />
    </div>
  )
}

export default App
