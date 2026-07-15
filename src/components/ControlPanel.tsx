/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppStore } from '../store';
import { Sliders, Plus, Trash2, Mountain, Settings2, Waves, Orbit, HelpCircle } from 'lucide-react';
import { NoiseType } from '../types';

export default function ControlPanel() {
  const {
    terrain,
    gridResolution,
    wireframe,
    wireframeColor,
    showWater,
    waterColor,
    setTerrain,
    setUI,
    addColorStop,
    removeColorStop,
    updateColorStop,
  } = useAppStore();

  const [newStopElevation, setNewStopElevation] = useState(0.5);
  const [newStopColor, setNewStopColor] = useState('#10b981');

  const handleAddStop = () => {
    addColorStop({
      elevation: Math.max(0, Math.min(1, newStopElevation)),
      color: newStopColor,
      label: `Custom Stop`
    });
  };

  return (
    <div className="flex flex-col h-full bg-[#141417] border border-[#2D2D33] rounded overflow-hidden">
      {/* Panel Header */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#18181B] border-b border-[#2D2D33]">
        <Sliders className="w-4 h-4 text-blue-400" />
        <span className="font-sans font-semibold text-xs tracking-wide text-[#E0E0E0]">
          TERRAIN PROCEDURAL PARAMS
        </span>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar text-[#E0E0E0] text-xs">
        
        {/* Core Geometry Settings */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-[#E0E0E0] border-b border-[#2D2D33] pb-1">
            <Mountain className="w-3.5 h-3.5 text-blue-400" />
            <span>Sculpting & Displacement</span>
          </div>

          <div className="space-y-2.5">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#A1A1AA]">Height Scale (Displacement)</span>
                <span className="font-mono text-blue-400">{terrain.heightScale}m</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="1"
                value={terrain.heightScale}
                onChange={(e) => setTerrain({ heightScale: Number(e.target.value) })}
                className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#A1A1AA]">Slope Sharpness (Exponent)</span>
                <span className="font-mono text-blue-400">{terrain.exponent}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="4.0"
                step="0.1"
                value={terrain.exponent}
                onChange={(e) => setTerrain({ exponent: Number(e.target.value) })}
                className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#A1A1AA]">Plateau Step Intensity</span>
                <span className="font-mono text-blue-400">{(terrain.plateauThreshold * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.05"
                value={terrain.plateauThreshold}
                onChange={(e) => setTerrain({ plateauThreshold: Number(e.target.value) })}
                className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[#A1A1AA]">Terrain Width (X)</span>
                  <span className="font-mono text-blue-400">{terrain.sizeX ?? 100}m</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="300"
                  step="5"
                  value={terrain.sizeX ?? 100}
                  onChange={(e) => setTerrain({ sizeX: Number(e.target.value) })}
                  className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[#A1A1AA]">Terrain Length (Y)</span>
                  <span className="font-mono text-blue-400">{terrain.sizeY ?? 100}m</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="300"
                  step="5"
                  value={terrain.sizeY ?? 100}
                  onChange={(e) => setTerrain({ sizeY: Number(e.target.value) })}
                  className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Noise Algorithms */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-[#E0E0E0] border-b border-[#2D2D33] pb-1">
            <Settings2 className="w-3.5 h-3.5 text-blue-400" />
            <span>Noise Profile & Math</span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[#A1A1AA] mb-1">Noise Algorithm</label>
              <select
                value={terrain.noiseType}
                onChange={(e) => setTerrain({ noiseType: e.target.value as NoiseType })}
                className="w-full bg-[#252529] border border-[#3F3F46] rounded px-2.5 py-1.5 text-[#E0E0E0] focus:outline-none focus:border-blue-500 font-mono text-[11px] cursor-pointer"
              >
                <option value="simplex">Simplex (Standard Perlin)</option>
                <option value="fbm">Fractional Brownian Motion (FBM)</option>
                <option value="ridged">Ridged Multifractal (Alpine Peaks)</option>
                <option value="billow">Billow (Rolling Hummocks)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[#A1A1AA]">Frequency</span>
                  <span className="font-mono text-blue-400">{terrain.frequency.toFixed(4)}</span>
                </div>
                <input
                  type="range"
                  min="0.002"
                  max="0.03"
                  step="0.0005"
                  value={terrain.frequency}
                  onChange={(e) => setTerrain({ frequency: Number(e.target.value) })}
                  className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[#A1A1AA]">Octaves (Detail)</span>
                  <span className="font-mono text-blue-400">{terrain.octaves}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  step="1"
                  value={terrain.octaves}
                  onChange={(e) => setTerrain({ octaves: Number(e.target.value) })}
                  className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[#A1A1AA]">Lacunarity</span>
                  <span className="font-mono text-blue-400">{terrain.lacunarity.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="1.5"
                  max="3.0"
                  step="0.05"
                  value={terrain.lacunarity}
                  onChange={(e) => setTerrain({ lacunarity: Number(e.target.value) })}
                  className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-[#A1A1AA]">Persistence</span>
                  <span className="font-mono text-blue-400">{terrain.persistence.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="0.9"
                  step="0.05"
                  value={terrain.persistence}
                  onChange={(e) => setTerrain({ persistence: Number(e.target.value) })}
                  className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Meteor Impact Crater (Shape sculpting) */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-[#E0E0E0] border-b border-[#2D2D33] pb-1">
            <Orbit className="w-3.5 h-3.5 text-blue-400" />
            <span>Impact Crater Shaping</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#A1A1AA]">Crater Depth</span>
                <span className="font-mono text-blue-400">{(terrain.craterDepth * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.05"
                value={terrain.craterDepth}
                onChange={(e) => setTerrain({ craterDepth: Number(e.target.value) })}
                className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#A1A1AA]">Crater Diameter</span>
                <span className="font-mono text-blue-400">{(terrain.craterScale * 200).toFixed(0)}m</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.5"
                step="0.02"
                value={terrain.craterScale}
                onChange={(e) => setTerrain({ craterScale: Number(e.target.value) })}
                className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Sea Level / Hydrology */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-[#E0E0E0] border-b border-[#2D2D33] pb-1">
            <Waves className="w-3.5 h-3.5 text-blue-400" />
            <span>Sea Level & Hydrology</span>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[#A1A1AA]">
              <span>Render Fluid Ocean</span>
              <button
                onClick={() => setUI('showWater', !showWater)}
                className={`w-9 h-5 rounded-full p-0.5 border border-[#3F3F46] transition-colors focus:outline-none cursor-pointer ${
                  showWater ? 'bg-blue-600' : 'bg-[#252529]'
                }`}
              >
                <div className={`w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                  showWater ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {showWater && (
              <div className="grid grid-cols-2 gap-3 animate-fade-in">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#A1A1AA]">Ocean Level</span>
                    <span className="font-mono text-blue-400">{terrain.waterLevel}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    step="1"
                    value={terrain.waterLevel}
                    onChange={(e) => setTerrain({ waterLevel: Number(e.target.value) })}
                    className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-[#A1A1AA] mb-1">Fluid Color</label>
                  <div className="flex gap-1.5">
                    <input
                      type="color"
                      value={waterColor}
                      onChange={(e) => setUI('waterColor', e.target.value)}
                      className="w-6 h-6 border-0 p-0 rounded cursor-pointer bg-transparent"
                    />
                    <span className="font-mono uppercase text-[#E0E0E0] pt-0.5">{waterColor}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mesh Quad Density & Wireframe */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-[#E0E0E0] border-b border-[#2D2D33] pb-1">
            <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
            <span>Wireframe / Mesh Resolution</span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#A1A1AA]">Mesh Resolution (Quads)</span>
                <span className="font-mono text-blue-400">{gridResolution}x{gridResolution}</span>
              </div>
              <input
                type="range"
                min="32"
                max="256"
                step="32"
                value={gridResolution}
                onChange={(e) => setUI('gridResolution', Number(e.target.value))}
                className="w-full accent-blue-500 h-1 bg-[#252529] rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between text-[#A1A1AA]">
              <span>Show Quad Wireframe Lines</span>
              <button
                onClick={() => setUI('wireframe', !wireframe)}
                className={`w-9 h-5 rounded-full p-0.5 border border-[#3F3F46] transition-colors focus:outline-none cursor-pointer ${
                  wireframe ? 'bg-blue-600' : 'bg-[#252529]'
                }`}
              >
                <div className={`w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                  wireframe ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {wireframe && (
              <div>
                <label className="block text-[#A1A1AA] mb-1">Wireframe Color</label>
                <div className="flex gap-1.5">
                  <input
                    type="color"
                    value={wireframeColor}
                    onChange={(e) => setUI('wireframeColor', e.target.value)}
                    className="w-6 h-6 border-0 p-0 rounded cursor-pointer bg-transparent"
                  />
                  <span className="font-mono uppercase text-[#E0E0E0] pt-0.5">{wireframeColor}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Elevation Gradient Color Stops */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-[#E0E0E0] border-b border-[#2D2D33] pb-1">
            <div className="w-3.5 h-3.5 rounded bg-gradient-to-r from-blue-600 to-indigo-600" />
            <span>Height Gradient Color Workspace</span>
          </div>

          {/* Color Ramp Preview */}
          <div className="h-4 rounded border border-[#3F3F46] relative overflow-hidden flex" style={{
            background: `linear-gradient(to right, ${terrain.colorStops.map(s => `${s.color} ${s.elevation * 100}%`).join(', ')})`
          }}>
            {terrain.colorStops.map((stop, i) => (
              <div
                key={i}
                className="absolute top-0 w-[2px] h-full bg-white pointer-events-none"
                style={{ left: `${stop.elevation * 100}%` }}
              />
            ))}
          </div>

          {/* List of stops */}
          <div className="space-y-1.5">
            {terrain.colorStops.map((stop, i) => (
              <div key={i} className="flex items-center justify-between gap-1 bg-[#252529] p-2 rounded border border-[#3F3F46]">
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={stop.color}
                    onChange={(e) => updateColorStop(i, { color: e.target.value })}
                    className="w-5 h-5 border-0 p-0 rounded cursor-pointer bg-transparent"
                  />
                  <span className="font-mono text-[10px] text-[#A1A1AA]">{stop.elevation.toFixed(2)}</span>
                  <input
                    type="text"
                    value={stop.label || `Level ${i+1}`}
                    onChange={(e) => updateColorStop(i, { label: e.target.value })}
                    className="bg-transparent text-[#E0E0E0] border-0 p-0 w-20 focus:outline-none focus:bg-[#141417] px-1 rounded font-medium text-[11px]"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="1.0"
                    step="0.01"
                    value={stop.elevation}
                    onChange={(e) => updateColorStop(i, { elevation: Number(e.target.value) })}
                    className="w-16 accent-blue-500 h-1 cursor-pointer bg-[#141417]"
                  />
                  <button
                    onClick={() => removeColorStop(i)}
                    className="p-1 text-[#52525B] hover:text-red-400 transition-colors cursor-pointer"
                    disabled={terrain.colorStops.length <= 1}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Color Stop Form */}
          <div className="bg-[#252529]/40 p-2 rounded border border-dashed border-[#3F3F46] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={newStopColor}
                onChange={(e) => setNewStopColor(e.target.value)}
                className="w-5 h-5 border-0 p-0 rounded cursor-pointer bg-transparent"
              />
              <span className="text-[10px] text-[#A1A1AA]">Elevation:</span>
              <input
                type="number"
                min="0"
                max="1.0"
                step="0.05"
                value={newStopElevation}
                onChange={(e) => setNewStopElevation(Math.max(0, Math.min(1, Number(e.target.value))))}
                className="w-12 bg-[#141417] border border-[#3F3F46] text-[#E0E0E0] rounded px-1.5 py-0.5 text-center font-mono text-[10px]"
              />
            </div>
            
            <button
              onClick={handleAddStop}
              className="flex items-center gap-1 bg-blue-600/10 text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white transition-colors px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Add Stop</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
