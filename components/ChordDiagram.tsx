
import React, { useState } from 'react';
import { ChordState } from '../types';

interface ChordDiagramProps {
  chord: ChordState;
  onToggleFinger: (string: number, fret: number) => void;
  onToggleMarker: (string: number) => void;
  onUpdate: (updates: Partial<ChordState>) => void;
  isExporting?: boolean;
  activePoint: { type: 'finger' | 'marker', string: number, fret?: number } | null;
  onSetActivePoint: (point: { type: 'finger' | 'marker', string: number, fret?: number } | null) => void;
}

const ChordDiagram: React.FC<ChordDiagramProps> = ({ chord, onToggleFinger, onToggleMarker, onUpdate, isExporting = false, activePoint, onSetActivePoint }) => {
  const isRotatedVisually = !!(chord.isRotateChartAndName && chord.orientation !== 'vertical');
  const rotationAngle = isRotatedVisually ? (chord.orientation === 'horizontal-left' ? -90 : 90) : 0;
  const counterRotationAngle = isRotatedVisually ? -rotationAngle : 0;

  // Rotação para os números/letras dos dedos
  const effectiveFingerRotation = (((chord.fingerNumbersRotation ?? chord.textRotation ?? 0) + counterRotationAngle) % 360 + 360) % 360;
  const tabTextRotation = effectiveFingerRotation;

  // Rotação para os marcadores e letras da base
  const effectiveBaseRotation = (((chord.baseLettersRotation ?? chord.textRotation ?? 0) + counterRotationAngle) % 360 + 360) % 360;
  const effectiveTextRotation = effectiveBaseRotation;

  const internalOrientation = isRotatedVisually ? 'vertical' : chord.orientation;
  const isHorizontal = internalOrientation !== 'vertical';
  const isNutLeft = internalOrientation === 'horizontal-left';
  const isNutRight = internalOrientation === 'horizontal-right';
  
  const GRID_WIDTH = (isHorizontal ? 280 * chord.heightMultiplier : 220 * chord.widthMultiplier);
  const GRID_HEIGHT = (isHorizontal ? 220 * chord.widthMultiplier : 280 * chord.heightMultiplier);
  
  const STRINGS = chord.strings || 6;
  const FRETS = chord.frets || 5;
  
  const MARGIN_X = 80; 
  const MARGIN_Y = 40; 
  
  const colSpacing = isHorizontal ? GRID_WIDTH / FRETS : GRID_WIDTH / (STRINGS - 1);
  const rowSpacing = isHorizontal ? GRID_HEIGHT / (STRINGS - 1) : GRID_HEIGHT / FRETS;
  const strokeWidth = chord.lineThickness;
  const halfStroke = strokeWidth / 2;

  const handleMarkerChange = (idx: number, val: string) => {
    const newMarkers = [...chord.bottomMarkers];
    newMarkers[idx] = val.toUpperCase();
    onUpdate({ bottomMarkers: newMarkers });
  };

  const handleFretLabelChange = (fretIndex: number, newValue: string) => {
    const newLabels = [...chord.fretLabels];
    newLabels[fretIndex] = newValue;
    onUpdate({ fretLabels: newLabels });
  };

  const fretInputSize = Math.max(32, (chord.fretFontSize || 14) * 1.5);
  const fingerFontSize = chord.fingerFontSize || 12;
  const markerFontSize = chord.markerFontSize || 14;

  const fingerRadius = Math.max(12, (fingerFontSize * 0.5) + 2);
  const barreThickness = chord.barre.thickness || 14;
  const capoThickness = (chord.capo?.thickness) || 16;

  const markerRadius = markerFontSize * 0.6;

  const footerSpace = (isExporting && !isHorizontal) ? (markerFontSize * 2 + (chord.markerOffset || 16)) : 0;
  const sideSpace = (isExporting && isHorizontal) ? (markerFontSize * 2 + (chord.markerOffset || 16)) : 0;
  
  const totalSvgHeight = isHorizontal ? (GRID_HEIGHT + MARGIN_Y * 2) : (GRID_HEIGHT + MARGIN_Y * 2 + footerSpace);
  const totalSvgWidth = isHorizontal ? (GRID_WIDTH + MARGIN_X * 2 + sideSpace) : (GRID_WIDTH + MARGIN_X * 2);

  // Helper para posicionar elementos baseado na orientação
  const getPos = (s: number, f: number) => {
    if (isHorizontal) {
      const x = isNutLeft ? (f * colSpacing + colSpacing / 2) : (GRID_WIDTH - (f * colSpacing + colSpacing / 2));
      // Inversão de cordas para que a Corda 1 (E grave) siga a rotação:
      // Vertical (E esq) -> Horiz Left (E baixo) ou Horiz Right (E cima)
      const y = isNutRight ? (s * rowSpacing) : (STRINGS - 1 - s) * rowSpacing;
      return { x, y };
    } else {
      return {
        x: s * colSpacing,
        y: f * rowSpacing + rowSpacing / 2
      };
    }
  };

  const getMarkerPos = (i: number) => {
    const offset = chord.markerOffset || 16;
    if (isHorizontal) {
      // Marcadores acompanham a rotação: 
      // Vertical Bottom -> Horiz Right (Nut Esq) ou Horiz Left (Nut Dir)
      const x = isNutLeft ? (GRID_WIDTH + offset) : (-offset);
      const y = isNutRight ? (i * rowSpacing) : (STRINGS - 1 - i) * rowSpacing;
      return { x, y };
    } else {
      return {
        x: i * colSpacing,
        y: GRID_HEIGHT + offset
      };
    }
  };

  const getFretLabelPos = (i: number) => {
    const offset = chord.fretOffset || 0;
    if (isHorizontal) {
      // Fret Labels acompanham a rotação:
      // Vertical Left -> Horiz Bottom (Nut Esq) ou Horiz Top (Nut Dir)
      const x = isNutLeft ? (i * colSpacing + colSpacing / 2) : (GRID_WIDTH - (i * colSpacing + colSpacing / 2));
      const y = isNutLeft ? (GRID_HEIGHT + 20 + offset) : (-20 - offset);
      return { x, y };
    } else {
      const x = -20 - offset;
      const y = i * rowSpacing + rowSpacing / 2;
      return { x, y };
    }
  };

  const innerHeight = totalSvgHeight + (chord.nameOffset || 24) + (chord.nameFontSize || 30);

  return (
    <div 
      className="flex flex-col items-center justify-center select-none relative"
      style={{
        width: isRotatedVisually ? `${innerHeight}px` : '100%',
        height: isRotatedVisually ? `${totalSvgWidth + 40}px` : 'auto',
        minHeight: isRotatedVisually ? `${totalSvgWidth + 40}px` : 'auto',
        fontFamily: chord.fontFamily
      }}
    >
      <div 
        className="flex flex-col items-center select-none relative animate-fade-in" 
        style={{ 
          transform: isRotatedVisually ? `rotate(${rotationAngle}deg)` : 'none',
          transformOrigin: 'center center',
          width: `${totalSvgWidth}px`,
          height: `${innerHeight}px`,
          gap: 0,
          fontFamily: chord.fontFamily
        }}
      >
      {/* Nome do Acorde */}
      <div 
        className="w-full flex justify-center items-center text-center px-4 relative z-20" 
        style={{ 
          marginBottom: `${chord.nameOffset ?? 24}px`,
          minHeight: '1.2em'
        }}
      >
        {isExporting ? (
           <div 
             style={{ 
               color: chord.nameColor,
               fontSize: `${chord.nameFontSize || 30}px`,
               fontWeight: chord.fontWeight,
               fontStyle: chord.italic ? 'italic' : 'normal',
               lineHeight: '1',
               whiteSpace: 'nowrap',
               fontFamily: chord.fontFamily
             }}
           >
             {chord.name || ""}
           </div>
        ) : (
          <input
            className="text-center outline-none bg-transparent border-b border-transparent focus:border-slate-300 py-1 transition-all"
            style={{ 
              color: chord.nameColor,
              fontSize: `${chord.nameFontSize || 30}px`,
              fontWeight: chord.fontWeight,
              fontStyle: chord.italic ? 'italic' : 'normal',
              width: '100%',
              fontFamily: chord.fontFamily,
              WebkitTextStroke: chord.textThickness > 0 ? `${chord.textThickness}px ${chord.nameColor}` : '0',
              paintOrder: 'stroke fill'
            }}
            value={chord.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            placeholder="Nome do Acorde"
          />
        )}
      </div>

      {/* Contêiner do Gráfico e Números das Casas */}
      <div className="relative flex items-center justify-center" style={{ width: totalSvgWidth }}>
        {!isExporting && (
          <div 
            className="absolute pointer-events-none"
            style={isHorizontal ? {
              width: GRID_WIDTH,
              height: `${fretInputSize}px`,
              top: isNutLeft ? `calc(${MARGIN_Y}px + ${GRID_HEIGHT}px + ${chord.fretOffset || 0}px)` : `calc(${MARGIN_Y}px - ${fretInputSize}px - ${chord.fretOffset || 0}px)`,
              left: MARGIN_X,
              zIndex: 10
            } : { 
              height: GRID_HEIGHT, 
              top: MARGIN_Y,
              left: `calc(${MARGIN_X}px - ${fretInputSize}px - ${chord.fretOffset || 0}px)`,
              width: `${fretInputSize}px`,
              zIndex: 10
            }}
          >
            {Array.from({ length: FRETS }).map((_, i) => {
              const labelValue = chord.fretLabels ? chord.fretLabels[i] : '';
              const pos = isHorizontal
                ? { left: isNutLeft ? (i * colSpacing + colSpacing / 2) : (GRID_WIDTH - (i * colSpacing + colSpacing / 2)), top: '50%' }
                : { top: i * rowSpacing + rowSpacing / 2, left: '50%' };

              return (
                <div 
                  key={`fret-edit-${i}`} 
                  className="absolute flex items-center justify-center overflow-visible pointer-events-auto"
                  style={{
                    ...pos,
                    transform: `translate(-50%, -50%) ${effectiveTextRotation ? `rotate(${effectiveTextRotation}deg)` : ''}`
                  }}
                >
                  <input
                    type="text"
                    inputMode="numeric"
                    onFocus={() => onSetActivePoint({ type: 'marker', string: -1, fret: i })} // Usando string -1 para indicar fret label
                    className={`text-center bg-transparent outline-none border-none focus:ring-0 transition-all placeholder:opacity-20`}
                    style={{ 
                      width: `${fretInputSize}px`,
                      height: `${fretInputSize}px`,
                      fontSize: `${chord.fretFontSize || 14}px`,
                      fontWeight: chord.fontWeight,
                      fontStyle: chord.italic ? 'italic' : 'normal',
                      color: chord.editingColor,
                      fontFamily: chord.fontFamily,
                      WebkitTextStroke: chord.textThickness > 0 ? `${chord.textThickness}px ${chord.editingColor}` : '0',
                      paintOrder: 'stroke fill'
                    }}
                    value={labelValue}
                    onChange={(e) => handleFretLabelChange(i, e.target.value)}
                    placeholder={(i + chord.startFret).toString()}
                  />
                </div>
              );
            })}
          </div>
        )}

        <svg
          width={totalSvgWidth}
          height={totalSvgHeight}
          viewBox={`-${MARGIN_X} -${MARGIN_Y} ${totalSvgWidth} ${totalSvgHeight}`}
          className="overflow-visible block"
          style={{ flexShrink: 0 }}
        >
          {/* Nut (Pestana do Braço) - Se não estiver cobrindo pontas, renderiza por baixo */}
          {chord.startFret === 1 && chord.coverNutLineEnds === false && (
            isHorizontal ? (
              <line 
                x1={isNutLeft ? 0 : GRID_WIDTH} 
                y1={-strokeWidth / 2} 
                x2={isNutLeft ? 0 : GRID_WIDTH} 
                y2={GRID_HEIGHT + strokeWidth / 2} 
                stroke={chord.nutColor || chord.mainColor} 
                strokeWidth={chord.nutThickness} 
                strokeLinecap="butt"
              />
            ) : (
              <line 
                x1={-strokeWidth / 2} 
                y1={0} 
                x2={GRID_WIDTH + strokeWidth / 2} 
                y2={0} 
                stroke={chord.nutColor || chord.mainColor} 
                strokeWidth={chord.nutThickness} 
                strokeLinecap="butt" 
              />
            )
          )}

          {/* Cordas */}
          {Array.from({ length: STRINGS }).map((_, i) => {
            const isNutFret = chord.startFret === 1;
            const shouldCoverEnds = chord.coverNutLineEnds !== false;
            const halfNut = chord.nutThickness / 2;
            const halfStroke = strokeWidth / 2;

            return Array.from({ length: FRETS }).map((_, f) => {
              const stringColor = (chord.stringColorsGrid && chord.stringColorsGrid[`${i}-${f}`]) || (chord.stringColors && chord.stringColors[i]) || chord.mainColor;

              let x1, y1, x2, y2;
              if (isHorizontal) {
                const y = i * rowSpacing;
                if (isNutLeft) {
                  x1 = f * colSpacing;
                  x2 = (f + 1) * colSpacing;
                  if (f === 0) x1 = isNutFret ? (shouldCoverEnds ? 0 : -halfNut) : -halfStroke;
                  if (f === FRETS - 1) x2 = GRID_WIDTH + halfStroke;
                } else {
                  x1 = GRID_WIDTH - (f + 1) * colSpacing;
                  x2 = GRID_WIDTH - f * colSpacing;
                  if (f === 0) x2 = isNutFret ? (shouldCoverEnds ? GRID_WIDTH : GRID_WIDTH + halfNut) : GRID_WIDTH + halfStroke;
                  if (f === FRETS - 1) x1 = -halfStroke;
                }
                y1 = y;
                y2 = y;
              } else {
                const x = i * colSpacing;
                y1 = f * rowSpacing;
                y2 = (f + 1) * rowSpacing;
                if (f === 0) y1 = isNutFret ? (shouldCoverEnds ? 0 : -halfNut) : -halfStroke;
                if (f === FRETS - 1) y2 = GRID_HEIGHT + halfStroke;
                x1 = x;
                x2 = x;
              }

              return (
                <line 
                  key={`string-${i}-fret-${f}`} 
                  x1={x1} 
                  y1={y1} 
                  x2={x2} 
                  y2={y2} 
                  stroke={stringColor} 
                  strokeWidth={strokeWidth} 
                  strokeLinecap="butt" 
                />
              );
            });
          })}

          {/* Trastes */}
          {Array.from({ length: FRETS + 1 }).map((_, i) => {
            const isFirstFret = i === 0;
            const isLastFret = i === FRETS;
            
            // Identifica se este traste é a posição do Nut
            let isNutFretPos = false;
            if (chord.startFret === 1) {
              if (isHorizontal) {
                isNutFretPos = isNutLeft ? isFirstFret : isLastFret;
              } else {
                isNutFretPos = isFirstFret;
              }
            }
            
            // Se for o Nut, já desenhamos acima com nutThickness
            if (isNutFretPos) return null;

            // Se for modo Tablatura, removemos as linhas horizontais do meio (casas)
            // mantendo apenas a primeira (ou Nut) e a última
            if (chord.isTablatureMode && i !== 0 && i !== FRETS) return null;

            const halfStroke = strokeWidth / 2;
            const isInitialLine = isHorizontal ? (isNutLeft ? i === 0 : i === FRETS) : i === 0;
            const fretColor = (isInitialLine && chord.nutColor) ? chord.nutColor : chord.mainColor;

            if (isHorizontal) {
              return (
                <line 
                  key={`fret-${i}`} 
                  x1={i * colSpacing} 
                  y1={-halfStroke} 
                  x2={i * colSpacing} 
                  y2={GRID_HEIGHT + halfStroke} 
                  stroke={fretColor} 
                  strokeWidth={strokeWidth} 
                  strokeLinecap="butt" 
                />
              );
            } else {
              return (
                <line 
                  key={`fret-${i}`} 
                  x1={-halfStroke} 
                  y1={i * rowSpacing} 
                  x2={GRID_WIDTH + halfStroke} 
                  y2={i * rowSpacing} 
                  stroke={fretColor} 
                  strokeWidth={strokeWidth} 
                  strokeLinecap="butt" 
                />
              );
            }
          })}

          {/* Nut (Pestana do Braço) - Renderizado no topo para cobrir perfeitamente as pontas das linhas */}
          {chord.startFret === 1 && chord.coverNutLineEnds !== false && (
            isHorizontal ? (
              <line 
                x1={isNutLeft ? 0 : GRID_WIDTH} 
                y1={-halfStroke} 
                x2={isNutLeft ? 0 : GRID_WIDTH} 
                y2={GRID_HEIGHT + halfStroke} 
                stroke={chord.nutColor || chord.mainColor} 
                strokeWidth={chord.nutThickness} 
                strokeLinecap="butt"
              />
            ) : (
              <line 
                x1={-halfStroke} 
                y1={0} 
                x2={GRID_WIDTH + halfStroke} 
                y2={0} 
                stroke={chord.nutColor || chord.mainColor} 
                strokeWidth={chord.nutThickness} 
                strokeLinecap="butt" 
              />
            )
          )}

          {/* Fret Labels Export */}
          {isExporting && Array.from({ length: FRETS }).map((_, i) => {
            const labelValue = chord.fretLabels[i];
            if (!labelValue) return null;
            
            const { x, y } = getFretLabelPos(i);
            
            return (
              <text
                key={`fret-export-${i}`}
                x={x}
                y={y}
                textAnchor="middle"
                dy={isHorizontal ? "0" : ".35em"}
                fill={chord.editingColor}
                fontSize={chord.fretFontSize || 14}
                fontWeight={chord.fontWeight}
                fontStyle={chord.italic ? 'italic' : 'normal'}
                transform={effectiveTextRotation ? `rotate(${effectiveTextRotation}, ${x}, ${y})` : undefined}
                style={{ 
                  fontFamily: chord.fontFamily,
                  stroke: chord.textThickness > 0 ? 'currentColor' : 'none',
                  strokeWidth: `${chord.textThickness}px`,
                  paintOrder: 'stroke fill'
                }}
              >
                {labelValue}
              </text>
            );
          })}

          {/* Hitboxes */}
          {!isExporting && Array.from({ length: STRINGS }).map((_, s) => (
            Array.from({ length: FRETS }).map((_, f) => {
              const { x, y } = getPos(s, f);
              const rectProps = isHorizontal ? {
                x: x - colSpacing / 2,
                y: y - rowSpacing / 2,
                width: colSpacing,
                height: rowSpacing
              } : {
                x: x - colSpacing / 2,
                y: y - rowSpacing / 2,
                width: colSpacing,
                height: rowSpacing
              };

              return (
                <rect
                  key={`hitbox-${s}-${f}`}
                  {...rectProps}
                  fill="transparent"
                  className={
                    chord.isIndividualDotActive
                      ? "hover:fill-emerald-500/20 cursor-pointer transition-colors duration-150"
                      : chord.isStringColoringActive 
                      ? "hover:fill-indigo-500/20 cursor-crosshair transition-colors duration-150" 
                      : chord.isNumberColoringActive
                      ? "hover:fill-indigo-500/20 cursor-crosshair transition-colors duration-150"
                      : "hover:fill-slate-100 cursor-pointer opacity-10"
                  }
                  onMouseEnter={() => onSetActivePoint({ type: 'finger', string: s, fret: f })}
                  onClick={() => onToggleFinger(s, f)}
                />
              );
            })
          ))}

          {/* Pestana (Barre) */}
          {chord.barre.active && (() => {
            const sStart = Math.min(chord.barre.startString, chord.barre.endString);
            const sEnd = Math.max(chord.barre.startString, chord.barre.endString);
            const pStart = getPos(sStart, chord.barre.fret);
            const pEnd = getPos(sEnd, chord.barre.fret);
            
            if (isHorizontal) {
              return (
                <rect
                  x={pStart.x - barreThickness / 2}
                  y={Math.min(pStart.y, pEnd.y) - barreThickness / 2}
                  width={barreThickness}
                  height={Math.abs(pStart.y - pEnd.y) + barreThickness}
                  rx={barreThickness / 2}
                  fill={chord.barreColor}
                  className="pointer-events-none"
                />
              );
            } else {
              return (
                <rect
                  x={pStart.x - barreThickness / 2}
                  y={pStart.y - barreThickness / 2}
                  width={Math.abs(pStart.x - pEnd.x) + barreThickness}
                  height={barreThickness}
                  rx={barreThickness / 2}
                  fill={chord.barreColor}
                  className="pointer-events-none"
                />
              );
            }
          })()}

          {/* Capotraste */}
          {chord.capo?.active && (() => {
            const pStart = getPos(0, chord.capo.fret);
            const pEnd = getPos(STRINGS - 1, chord.capo.fret);
            const color = chord.capoColor || chord.capo.color || '#000000';
            
            const rect = isHorizontal ? (
              <rect
                x={pStart.x - capoThickness / 2}
                y={Math.min(pStart.y, pEnd.y) - capoThickness / 2}
                width={capoThickness}
                height={Math.abs(pStart.y - pEnd.y) + capoThickness}
                rx={capoThickness / 4}
                fill={color}
                className="pointer-events-none"
              />
            ) : (
              <rect
                x={Math.min(pStart.x, pEnd.x) - capoThickness / 2}
                y={pStart.y - capoThickness / 2}
                width={Math.abs(pStart.x - pEnd.x) + capoThickness}
                height={capoThickness}
                rx={capoThickness / 4}
                fill={color}
                className="pointer-events-none"
              />
            );

            let nameText = null;
            if (chord.capo.showName) {
              const textStr = chord.capo.capoName || `CAP CASA ${chord.capo.fret + 1}ª`;
              const textColor = chord.capo.capoNameColor || '#FFFFFF';
              const fontSize = chord.capo.capoNameFontSize ?? Math.max(8, (chord.fretFontSize || 14) * 0.7);
              
              const textX = isHorizontal ? pStart.x : (pStart.x + pEnd.x) / 2;
              const textY = isHorizontal ? (pStart.y + pEnd.y) / 2 : pStart.y;
              const rotation = isHorizontal ? -90 : 0;
              
              nameText = (
                <text
                  x={textX}
                  y={textY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={textColor}
                  fontSize={fontSize}
                  fontWeight={chord.fontWeight}
                  fontStyle={chord.italic ? 'italic' : 'normal'}
                  style={{ fontFamily: chord.fontFamily, pointerEvents: 'none' }}
                  transform={rotation !== 0 ? `rotate(${rotation}, ${textX}, ${textY})` : undefined}
                >
                  {textStr}
                </text>
              );
            }

            return (
              <g key="capo-group">
                {rect}
                {nameText}
              </g>
            );
          })()}

          {/* Setas Indicativas */}
          {(chord.arrows || []).map((arrow) => {
            const { x, y } = getPos(arrow.string, arrow.fret);
            const size = arrow.size;
            const color = arrow.color;
            
            // Definição da rotação baseada na direção
            const rotations = {
              up: 180,
              down: 0,
              left: 90,
              right: -90
            };
            const rotation = rotations[arrow.direction] || 0;

            // Desenhar a seta (uma seta simples voltada para baixo por padrão)
            // Usaremos um path para a cabeça da seta e uma linha para o corpo
            const headSize = size * 0.4;
            
            return (
              <g 
                key={arrow.id} 
                className="pointer-events-none"
                transform={`translate(${x}, ${y}) rotate(${rotation})`}
              >
                {/* Corpo da seta */}
                {!arrow.onlyHead && (
                  <line 
                    x1="0" y1={-size / 2} 
                    x2="0" y2={size / 2} 
                    stroke={color} 
                    strokeWidth={size * 0.15} 
                    strokeLinecap="round" 
                  />
                )}
                {/* Cabeça da seta */}
                <path 
                  d={`M ${-headSize/2} ${size/2 - headSize} L 0 ${size/2} L ${headSize/2} ${size/2 - headSize}`}
                  fill="none"
                  stroke={color}
                  strokeWidth={size * 0.15}
                  strokeLinecap="round"
                  strokeJoin="round"
                />
                {/* Texto na seta */}
                {arrow.text && (
                  <text
                    x="0"
                    y={arrow.onlyHead ? (size / 2 - headSize - 5) : (-size / 2 - 5)}
                    textAnchor="middle"
                    fill={color}
                    fontSize={Math.max(8, size * 0.45)}
                    fontWeight={chord.fontWeight}
                    fontStyle={chord.italic ? 'italic' : 'normal'}
                    style={{ 
                      fontFamily: chord.fontFamily,
                      transform: `rotate(${-rotation}deg)`,
                      transformOrigin: '0px -15px'
                    }}
                  >
                    {arrow.text}
                  </text>
                )}
              </g>
            );
          })}

          {/* Dedos */}
          {chord.fingers.map((f, i) => {
            const { x, y } = getPos(f.string, f.fret);
            const isIndividualBall = f.isIndividualBall || f.value === '●';
            const ballRadius = f.size ? (f.size / 2) : (chord.individualDotSize ? chord.individualDotSize / 2 : fingerRadius);
            const currentRadius = isIndividualBall ? ballRadius : fingerRadius;
            const ballColor = f.color || chord.individualDotColor || '#16a34a';
            const fingerColor = isIndividualBall ? ballColor : (f.color || chord.editingColor);
            
            return (
              <g key={`finger-${i}`} className="pointer-events-none">
                {isIndividualBall ? (
                  // Bola Individual: círculo preenchido sólido com a cor e raio definidos, sem texto interno
                  <circle
                    cx={x}
                    cy={y}
                    r={currentRadius}
                    fill={ballColor}
                    stroke={ballColor}
                    strokeWidth={1}
                  />
                ) : chord.isTablatureMode ? (
                  // No modo tablatura, ocultamos o círculo e cortamos a corda com um fundo
                  <rect
                    x={x - fingerRadius * (f.value.length > 1 ? 1.1 : 0.8)}
                    y={y - fingerRadius * 0.8}
                    width={fingerRadius * (f.value.length > 1 ? 2.2 : 1.6)}
                    height={fingerRadius * 1.6}
                    fill={chord.backgroundColor}
                  />
                ) : (
                  (chord.fillFingers || f.value === 'O') && (
                    <circle
                      cx={x}
                      cy={y}
                      r={currentRadius}
                      fill={(chord.fillFingers || f.value === 'O') ? fingerColor : 'none'}
                      stroke={fingerColor}
                      strokeWidth={strokeWidth}
                    />
                  )
                )}
                {!isIndividualBall && (f.value !== 'O' || chord.isTablatureMode) && (!chord.isEditingFingerLetters || isExporting) && (
                  <text
                    x={x}
                    y={y}
                    textAnchor="middle"
                    dy=".35em"
                    fill={chord.isTablatureMode ? fingerColor : (chord.fillFingers ? chord.backgroundColor : fingerColor)}
                    fontSize={fingerFontSize}
                    fontWeight={chord.fontWeight}
                    fontStyle={chord.italic ? 'italic' : 'normal'}
                    transform={tabTextRotation ? `rotate(${tabTextRotation}, ${x}, ${y})` : undefined}
                    style={{ 
                      fontFamily: chord.fontFamily,
                      stroke: chord.textThickness > 0 ? 'currentColor' : 'none',
                      strokeWidth: `${chord.textThickness}px`,
                      paintOrder: 'stroke fill'
                    }}
                  >
                    {f.value}
                  </text>
                )}
              </g>
            );
          })}

          {/* Marcadores Export */}
          {isExporting && Array.from({ length: STRINGS }).map((_, i) => {
            const markerValue = chord.bottomMarkers[i];
            if (!markerValue) return null;

            const { x, y } = getMarkerPos(i);
            const isBall = markerValue === '●';
            const ballColor = chord.bottomMarkerColors?.[i] || chord.individualDotColor || '#16a34a';
            const ballSize = chord.bottomMarkerSizes?.[i] || chord.individualDotSize || 15;
            const ballRadius = ballSize / 2;
            const markerColor = isBall ? ballColor : chord.markerColor;
            const currentMarkerRadius = isBall ? ballRadius : markerRadius;
            const markerTextRotation = effectiveTextRotation;

            return (
              <g key={`marker-export-${i}`}>
                {isBall ? (
                  <circle
                    cx={x}
                    cy={y}
                    r={currentMarkerRadius}
                    fill={ballColor}
                    stroke={ballColor}
                    strokeWidth={1}
                  />
                ) : (
                  <>
                    {/* Fundo do marcador se o preenchimento global estiver ativo */}
                    {chord.fillMarkers && (
                      <ellipse
                        cx={x}
                        cy={y}
                        rx={currentMarkerRadius * 1.5}
                        ry={currentMarkerRadius * 1.6}
                        fill={markerColor}
                      />
                    )}
                    
                    <text
                      x={x}
                      y={y}
                      textAnchor="middle"
                      dy=".35em"
                      fill={chord.fillMarkers ? chord.backgroundColor : markerColor}
                      fontSize={markerFontSize}
                      fontWeight={chord.fontWeight}
                      fontStyle={chord.italic ? 'italic' : 'normal'}
                      transform={markerTextRotation ? `rotate(${markerTextRotation}, ${x}, ${y})` : undefined}
                      style={{ 
                        fontFamily: chord.fontFamily, 
                        textTransform: 'uppercase',
                        stroke: chord.textThickness > 0 ? 'currentColor' : 'none',
                        strokeWidth: `${chord.textThickness}px`,
                        paintOrder: 'stroke fill'
                      }}
                    >
                      {markerValue.toUpperCase()}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* Dedos Edit Overlay */}
        {!isExporting && chord.isEditingFingerLetters && (
          <div 
            className="absolute top-0 left-0 w-full h-full pointer-events-none z-35"
          >
            {chord.fingers.map((f, i) => {
              const { x, y } = getPos(f.string, f.fret);
              const left = MARGIN_X + x;
              const top = MARGIN_Y + y;
              const radius = fingerRadius;
              const fingerColor = f.color || chord.editingColor;

              return (
                <div 
                  key={`finger-input-${i}`}
                  className="absolute pointer-events-auto flex items-center justify-center"
                  style={{
                    left: `${left}px`,
                    top: `${top}px`,
                    width: `${radius * 2 * (f.value.length > 1 ? 1.3 : 1)}px`,
                    height: `${radius * 2}px`,
                    transform: `translate(-50%, -50%) rotate(${tabTextRotation}deg)`,
                    transformOrigin: 'center'
                  }}
                >
                  <input
                    type="text"
                    maxLength={3}
                    className="w-full h-full text-center bg-transparent border-none outline-none p-0 select-all cursor-text font-bold"
                    style={{
                      fontSize: `${chord.fingerFontSize || 16}px`,
                      color: chord.isTablatureMode ? fingerColor : (chord.fillFingers ? chord.backgroundColor : fingerColor),
                      fontFamily: chord.fontFamily,
                      fontStyle: chord.italic ? 'italic' : 'normal',
                      fontWeight: chord.fontWeight,
                    }}
                    value={f.value}
                    onChange={(e) => {
                      const val = e.target.value;
                      const newFingers = [...chord.fingers];
                      newFingers[i] = { ...newFingers[i], value: val };
                      onUpdate({ fingers: newFingers });
                    }}
                    placeholder="A"
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* Marcadores Edit */}
        {!isExporting && (
          <div 
            className="absolute pointer-events-none"
            style={isHorizontal ? {
              width: '40px',
              height: GRID_HEIGHT,
              left: isNutRight ? `calc(${MARGIN_X}px - 40px - ${chord.markerOffset || 16}px)` : `calc(${MARGIN_X}px + ${GRID_WIDTH}px + ${chord.markerOffset || 16}px)`,
              top: MARGIN_Y,
              zIndex: 30
            } : { 
              width: GRID_WIDTH,
              height: '40px',
              left: MARGIN_X,
              top: `calc(${MARGIN_Y}px + ${GRID_HEIGHT}px + ${chord.markerOffset || 16}px)`,
              zIndex: 30
            }}
          >
            {Array.from({ length: STRINGS }).map((_, i) => {
              const markerValue = chord.bottomMarkers[i];
              const isBall = markerValue === '●';
              const ballColor = chord.bottomMarkerColors?.[i] || chord.individualDotColor || '#16a34a';
              const ballSize = chord.bottomMarkerSizes?.[i] || chord.individualDotSize || 15;
              const markerEditRot = effectiveTextRotation;
              const pos = isHorizontal 
                ? { top: isNutRight ? (i * rowSpacing) : (STRINGS - 1 - i) * rowSpacing, left: '50%' }
                : { left: i * colSpacing, top: '50%' };

              const markerColor = isBall ? ballColor : chord.markerColor;
              const displayWidth = isBall ? ballSize : markerFontSize * 1.5;
              const displayHeight = isBall ? ballSize : markerFontSize * 1.5;

              return (
                <div 
                  key={`marker-edit-${i}`} 
                  className="absolute flex flex-col items-center pointer-events-auto"
                  style={{
                    ...pos,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <div className={isHorizontal ? "flex flex-row-reverse items-center gap-2" : "flex flex-col items-center gap-2"}>
                    <div
                      onClick={() => onToggleMarker(i)}
                      onMouseEnter={() => onSetActivePoint({ type: 'marker', string: i })}
                      className={`flex items-center justify-center cursor-pointer transition-all ${
                        isBall ? 'rounded-full shadow-xs' : (chord.fillMarkers ? 'rounded-full' : '')
                      } ${chord.isIndividualDotActive ? 'hover:scale-125' : ''} ${
                        activePoint?.type === 'marker' && activePoint?.string === i ? 'ring-2 ring-indigo-400' : ''
                      }`}
                      style={{
                        width: `${displayWidth}px`,
                        height: `${displayHeight}px`,
                        fontSize: `${chord.markerFontSize || 14}px`,
                        fontWeight: chord.fontWeight,
                        fontStyle: chord.italic ? 'italic' : 'normal',
                        color: isBall 
                          ? 'transparent'
                          : (markerValue
                            ? (chord.fillMarkers ? chord.backgroundColor : markerColor) 
                            : (markerColor + '40')),
                        backgroundColor: isBall 
                          ? ballColor 
                          : ((markerValue && chord.fillMarkers) ? markerColor : 'transparent'),
                        borderRadius: '50%',
                        fontFamily: chord.fontFamily,
                        transform: markerEditRot ? `rotate(${markerEditRot}deg)` : 'none',
                        position: 'relative'
                      }}
                    >
                      {isBall ? null : (
                        chord.isEditingBaseLetters ? (
                          <input 
                            type="text"
                            className="w-full h-full bg-transparent border-none outline-none text-center p-0"
                            value={markerValue}
                            onChange={(e) => handleMarkerChange(i, e.target.value)}
                            onFocus={() => onSetActivePoint({ type: 'marker', string: i })}
                            style={{ 
                              color: 'inherit', 
                              fontSize: 'inherit', 
                              fontWeight: 'inherit', 
                              fontStyle: 'inherit',
                              fontFamily: 'inherit'
                            }}
                          />
                        ) : (
                          markerValue ? markerValue.toUpperCase() : null
                        )
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default ChordDiagram;
