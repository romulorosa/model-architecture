import React, { useState, useEffect } from 'react';
import { Slider } from './ui/slider';
import { ZoomIn, ZoomOut, Maximize2, Move } from 'lucide-react';

const ModelTradeoffGraph = () => {
  const [layers, setLayers] = useState(35);
  const [width, setWidth] = useState(8192);
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [svgRef, setSvgRef] = useState(null);
  const [isCtrlPressed, setIsCtrlPressed] = useState(false);
  
  // Track Ctrl/Cmd key state
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey) {
        setIsCtrlPressed(true);
      }
    };
    
    const handleKeyUp = (e) => {
      if (!e.ctrlKey && !e.metaKey) {
        setIsCtrlPressed(false);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);
  
  // Calculate metrics based on layers and width
  const performance = Math.min(100, (layers * 0.8 + (width / 163.84)));
  const speed = Math.max(0, 100 - (layers * 0.6 + (width / 163.84)));
  const memory = Math.min(100, (layers * 0.5 + (width / 81.92)));
  
  // Triangle vertices for the tradeoff space
  const baseRadius = 200;
  const centerX = 300;
  const centerY = 300;
  const radius = baseRadius * zoom;
  
  // Calculate vertices of triangle (Performance, Speed, Memory)
  const performanceVertex = {
    x: centerX,
    y: centerY - radius,
    label: 'Performance/Capability'
  };
  
  const speedVertex = {
    x: centerX - radius * Math.cos(Math.PI / 6),
    y: centerY + radius * Math.sin(Math.PI / 6),
    label: 'Speed/Efficiency'
  };
  
  const memoryVertex = {
    x: centerX + radius * Math.cos(Math.PI / 6),
    y: centerY + radius * Math.sin(Math.PI / 6),
    label: 'Memory/Size'
  };
  
  // Calculate position of current model configuration
  const totalScore = performance + speed + (100 - memory);
  const perfWeight = performance / totalScore;
  const speedWeight = speed / totalScore;
  const memWeight = (100 - memory) / totalScore;
  
  const modelX = performanceVertex.x * perfWeight + speedVertex.x * speedWeight + memoryVertex.x * memWeight;
  const modelY = performanceVertex.y * perfWeight + speedVertex.y * speedWeight + memoryVertex.y * memWeight;
  
  // Model visibility toggles
  const [visibleModels, setVisibleModels] = useState({
    'Claude Opus': true,
    'Claude Sonnet': true,
    'Claude Haiku': true,
    'GPT-4': true,
    'GPT-3.5': true,
    'Gemini Ultra': true,
    'Gemini Pro': true,
    'Llama 3 70B': true,
    'Llama 3 8B': true,
    'DeepSeek-V3': true,
    'DeepSeek-V2': true,
  });
  
  // Reference models
  const referenceModels = [
    { name: 'Claude Opus', layers: 80, width: 16384, color: '#8b5cf6', company: 'Anthropic' },
    { name: 'Claude Sonnet', layers: 50, width: 8192, color: '#3b82f6', company: 'Anthropic' },
    { name: 'Claude Haiku', layers: 30, width: 4096, color: '#10b981', company: 'Anthropic' },
    { name: 'GPT-4', layers: 75, width: 14336, color: '#f59e0b', company: 'OpenAI' },
    { name: 'GPT-3.5', layers: 40, width: 6144, color: '#fbbf24', company: 'OpenAI' },
    { name: 'Gemini Ultra', layers: 70, width: 12288, color: '#ec4899', company: 'Google' },
    { name: 'Gemini Pro', layers: 45, width: 8192, color: '#f472b6', company: 'Google' },
    { name: 'Llama 3 70B', layers: 60, width: 10240, color: '#06b6d4', company: 'Meta' },
    { name: 'Llama 3 8B', layers: 35, width: 5120, color: '#22d3ee', company: 'Meta' },
    { name: 'DeepSeek-V3', layers: 61, width: 7168, color: '#a855f7', company: 'DeepSeek' },
    { name: 'DeepSeek-V2', layers: 60, width: 5120, color: '#c084fc', company: 'DeepSeek' },
  ];
  
  const calculateModelPosition = (l, w) => {
    const perf = Math.min(100, (l * 0.8 + (w / 163.84)));
    const spd = Math.max(0, 100 - (l * 0.6 + (w / 163.84)));
    const mem = Math.min(100, (l * 0.5 + (w / 81.92)));
    
    const total = perf + spd + (100 - mem);
    const pW = perf / total;
    const sW = spd / total;
    const mW = (100 - mem) / total;
    
    return {
      x: performanceVertex.x * pW + speedVertex.x * sW + memoryVertex.x * mW,
      y: performanceVertex.y * pW + speedVertex.y * sW + memoryVertex.y * mW
    };
  };

  // Mouse/touch handlers for panning
  const handleMouseDown = (e) => {
    if (!svgRef) return;
    e.preventDefault();
    setIsDragging(true);
    
    setDragStart({ x: e.clientX - panX * zoom, y: e.clientY - panY * zoom });
  };
  
  const handleMouseMove = (e) => {
    if (!isDragging || !svgRef) return;
    e.preventDefault();
    
    const newPanX = (e.clientX - dragStart.x) / zoom;
    const newPanY = (e.clientY - dragStart.y) / zoom;
    
    // Calculate boundaries based on zoom
    const maxPanX = (300 / zoom) * (zoom - 1);
    const maxPanY = (300 / zoom) * (zoom - 1);
    
    // Constrain panning to keep content within view
    setPanX(Math.max(-maxPanX, Math.min(maxPanX, newPanX)));
    setPanY(Math.max(-maxPanY, Math.min(maxPanY, newPanY)));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };
  
  // Global mouse handlers for smoother dragging
  useEffect(() => {
    const handleGlobalMouseMove = (e) => {
      if (!isDragging || !svgRef) return;
      e.preventDefault();
      
      const newPanX = (e.clientX - dragStart.x) / zoom;
      const newPanY = (e.clientY - dragStart.y) / zoom;
      
      // Calculate boundaries - very generous for high zoom levels
      const contentPadding = 400;
      const maxPanX = contentPadding;
      const maxPanY = contentPadding;
      
      // Constrain panning to keep content within view
      setPanX(Math.max(-maxPanX, Math.min(maxPanX, newPanX)));
      setPanY(Math.max(-maxPanY, Math.min(maxPanY, newPanY)));
    };
    
    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };
    
    if (isDragging) {
      window.addEventListener('mousemove', handleGlobalMouseMove);
      window.addEventListener('mouseup', handleGlobalMouseUp);
    }
    
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, dragStart, zoom, svgRef]);
  
  const handleWheel = (e) => {
    // Only zoom if Ctrl (Windows/Linux) or Cmd (macOS) is pressed
    if (!e.ctrlKey && !e.metaKey) {
      return; // Allow normal page scrolling
    }
    
    e.preventDefault();
    e.stopPropagation();
    
    if (!svgRef) return;
    
    // Determine zoom direction and amount
    const zoomDelta = e.deltaY > 0 ? -0.1 : 0.1;
    const newZoom = Math.max(0.5, Math.min(3.0, zoom + zoomDelta));
    
    if (newZoom === zoom) return; // No change if at limits
    
    // Pass mouse position to zoom towards it
    handleZoomChange(newZoom, e.clientX, e.clientY);
  };
  
  const resetView = () => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
  };
  
  const handleZoomChange = (newZoom, mouseX = null, mouseY = null) => {
    // When zooming, adjust pan to keep content centered and within bounds
    const zoomRatio = newZoom / zoom;
    
    let newPanX, newPanY;
    
    if (mouseX !== null && mouseY !== null && svgRef) {
      // Zoom towards mouse position
      const rect = svgRef.getBoundingClientRect();
      const relX = (mouseX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
      const relY = (mouseY - rect.top) / rect.height - 0.5;
      
      // Calculate the shift needed to keep the mouse position fixed
      const viewWidth = 600 / zoom;
      const viewHeight = 600 / zoom;
      const newViewWidth = 600 / newZoom;
      const newViewHeight = 600 / newZoom;
      
      newPanX = panX + relX * (viewWidth - newViewWidth);
      newPanY = panY + relY * (viewHeight - newViewHeight);
    } else {
      // Zoom towards center (button clicks)
      newPanX = panX * zoomRatio;
      newPanY = panY * zoomRatio;
    }
    
    // Calculate boundaries - very generous to allow seeing all parts of pyramid at high zoom
    const contentPadding = 400; // Increased significantly for 300% zoom
    const maxPanX = contentPadding;
    const maxPanY = contentPadding;
    
    // Constrain to boundaries with generous padding
    newPanX = Math.max(-maxPanX, Math.min(maxPanX, newPanX));
    newPanY = Math.max(-maxPanY, Math.min(maxPanY, newPanY));
    
    setZoom(newZoom);
    setPanX(newPanX);
    setPanY(newPanY);
  };
  
  const toggleModel = (modelName) => {
    setVisibleModels(prev => ({
      ...prev,
      [modelName]: !prev[modelName]
    }));
  };
  
  const toggleCompany = (company) => {
    const companyModels = referenceModels.filter(m => m.company === company);
    const allVisible = companyModels.every(m => visibleModels[m.name]);
    const newState = { ...visibleModels };
    companyModels.forEach(m => {
      newState[m.name] = !allVisible;
    });
    setVisibleModels(newState);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-slate-50 rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Model Architecture Tradeoff Space</h2>
      <p className="text-sm text-gray-600 mb-4 text-center">
        Like databases balancing CAP theorem, language models balance Performance, Speed, and Memory
      </p>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main graph area */}
        <div className="lg:col-span-3">
          {/* Zoom controls */}
          <div className="flex justify-center gap-2 mb-4">
            <button
              onClick={() => handleZoomChange(Math.max(0.5, zoom - 0.25))}
              className="flex items-center gap-1 px-3 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={zoom <= 0.5}
            >
              <ZoomOut size={16} />
              <span className="text-sm">Zoom Out</span>
            </button>
            <button
              onClick={resetView}
              className="flex items-center gap-1 px-3 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <Maximize2 size={16} />
              <span className="text-sm">Reset View</span>
            </button>
            <button
              onClick={() => handleZoomChange(Math.min(3.0, zoom + 0.25))}
              className="flex items-center gap-1 px-3 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={zoom >= 3.0}
            >
              <ZoomIn size={16} />
              <span className="text-sm">Zoom In</span>
            </button>
            <div className="flex items-center px-3 py-2 bg-slate-100 border border-slate-300 rounded-lg">
              <span className="text-sm font-medium">{(zoom * 100).toFixed(0)}%</span>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-slate-300 p-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Move size={16} />
              <span>Click and drag to pan • Hold {typeof navigator !== 'undefined' && navigator.platform.includes('Mac') ? 'Cmd' : 'Ctrl'} + Scroll to zoom</span>
            </div>
          </div>
      
          {/* Triangle visualization */}
          <svg 
            ref={setSvgRef}
            width="600" 
            height="600" 
            className={`mx-auto mb-6 border-2 rounded-lg bg-white select-none transition-colors ${
              isCtrlPressed ? 'border-blue-400 cursor-zoom-in' : isDragging ? 'border-slate-300 cursor-grabbing' : 'border-slate-300 cursor-grab'
            }`}
            viewBox={`${centerX - 300/zoom - panX} ${centerY - 300/zoom - panY} ${600/zoom} ${600/zoom}`}
            onMouseDown={handleMouseDown}
            onWheel={handleWheel}
            style={{ touchAction: 'none' }}
          >
        {/* Triangle */}
        <polygon
          points={`${performanceVertex.x},${performanceVertex.y} ${speedVertex.x},${speedVertex.y} ${memoryVertex.x},${memoryVertex.y}`}
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2"
        />
        
        {/* Grid lines */}
        <line x1={performanceVertex.x} y1={performanceVertex.y} x2={centerX} y2={centerY} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
        <line x1={speedVertex.x} y1={speedVertex.y} x2={centerX} y2={centerY} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
        <line x1={memoryVertex.x} y1={memoryVertex.y} x2={centerX} y2={centerY} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
        
        {/* Vertex labels */}
        <text x={performanceVertex.x} y={performanceVertex.y - 20} textAnchor="middle" fontSize={14/zoom} className="font-semibold fill-slate-700">
          {performanceVertex.label}
        </text>
        <text x={speedVertex.x - 60} y={speedVertex.y + 20} textAnchor="middle" fontSize={14/zoom} className="font-semibold fill-slate-700">
          {speedVertex.label}
        </text>
        <text x={memoryVertex.x + 60} y={memoryVertex.y + 20} textAnchor="middle" fontSize={14/zoom} className="font-semibold fill-slate-700">
          {memoryVertex.label}
        </text>
        
        {/* Reference models */}
        {referenceModels.filter(model => visibleModels[model.name]).map((model) => {
          const pos = calculateModelPosition(model.layers, model.width);
          return (
            <g key={model.name}>
              <circle cx={pos.x} cy={pos.y} r={6/zoom} fill={model.color} opacity="0.7" />
              <text x={pos.x} y={pos.y - 12/zoom} textAnchor="middle" fontSize={12/zoom} className="font-medium" fill={model.color}>
                {model.name}
              </text>
            </g>
          );
        })}
        
        {/* Current configuration */}
        <circle cx={modelX} cy={modelY} r={8/zoom} fill="#ef4444" />
        <circle cx={modelX} cy={modelY} r={12/zoom} fill="none" stroke="#ef4444" strokeWidth={2/zoom} />
        <text x={modelX} y={modelY - 18/zoom} textAnchor="middle" fontSize={14/zoom} className="font-bold fill-red-600">
          Your Config
        </text>
      </svg>
      
      {/* Controls */}
      <div className="space-y-6">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium">Number of Layers: {layers}</label>
            <span className="text-xs text-gray-500">Min: 10 | Max: 100</span>
          </div>
          <Slider
            value={[layers]}
            onValueChange={(val) => setLayers(val[0])}
            min={10}
            max={100}
            step={5}
            className="w-full"
          />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium">Layer Width (dimensions): {width}</label>
            <span className="text-xs text-gray-500">Min: 2048 | Max: 16384</span>
          </div>
          <Slider
            value={[width]}
            onValueChange={(val) => setWidth(val[0])}
            min={2048}
            max={16384}
            step={1024}
            className="w-full"
          />
        </div>
      </div>
      
      {/* Metrics display */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="text-xs text-gray-500 mb-1">Performance</div>
          <div className="text-2xl font-bold text-purple-600">{performance.toFixed(0)}%</div>
          <div className="text-xs text-gray-600 mt-1">Reasoning & capability</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="text-xs text-gray-500 mb-1">Speed</div>
          <div className="text-2xl font-bold text-blue-600">{speed.toFixed(0)}%</div>
          <div className="text-xs text-gray-600 mt-1">Inference efficiency</div>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <div className="text-xs text-gray-500 mb-1">Memory Cost</div>
          <div className="text-2xl font-bold text-red-600">{memory.toFixed(0)}%</div>
          <div className="text-xs text-gray-600 mt-1">Resource usage</div>
        </div>
      </div>
        </div>
        
        {/* Model visibility controls sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-slate-300 p-4 sticky top-4">
            <h3 className="font-semibold text-lg mb-4">Visible Models</h3>
            
            {/* Group by company */}
            {['Anthropic', 'OpenAI', 'Google', 'Meta', 'DeepSeek'].map(company => {
              const companyModels = referenceModels.filter(m => m.company === company);
              const allVisible = companyModels.every(m => visibleModels[m.name]);
              const someVisible = companyModels.some(m => visibleModels[m.name]);
              
              return (
                <div key={company} className="mb-4">
                  <button
                    onClick={() => toggleCompany(company)}
                    className="flex items-center gap-2 mb-2 font-medium text-sm text-slate-700 hover:text-slate-900 w-full"
                  >
                    <div className={`w-4 h-4 border-2 rounded flex items-center justify-center ${
                      allVisible ? 'bg-blue-500 border-blue-500' : someVisible ? 'bg-blue-200 border-blue-500' : 'border-slate-300'
                    }`}>
                      {allVisible && <span className="text-white text-xs">✓</span>}
                      {someVisible && !allVisible && <span className="text-blue-700 text-xs">-</span>}
                    </div>
                    <span className="font-semibold">{company}</span>
                  </button>
                  
                  <div className="ml-6 space-y-2">
                    {companyModels.map(model => (
                      <label key={model.name} className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 p-1 rounded">
                        <input
                          type="checkbox"
                          checked={visibleModels[model.name]}
                          onChange={() => toggleModel(model.name)}
                          className="w-4 h-4 rounded border-slate-300"
                        />
                        <div className="flex items-center gap-2 flex-1">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: model.color }}></div>
                          <span className="text-sm">{model.name}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Key insight */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">The Tradeoff Principle</h3>
        <p className="text-sm text-blue-800">
          You cannot maximize all three. Increasing layers/width improves performance but costs speed and memory. 
          Like database CAP theorem, you must choose which properties matter most for your use case.
        </p>
      </div>
      
      {/* Detailed explanations */}
      <div className="mt-6 bg-slate-100 border border-slate-300 rounded-lg p-6">
        <h3 className="font-semibold text-slate-900 mb-4 text-lg">Understanding the Metrics</h3>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-purple-700 mb-2 flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
              Performance / Capability
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              Refers to the model's ability to handle complex reasoning tasks, understand nuanced context, 
              and generate high-quality outputs. Higher performance means better results on difficult problems 
              like advanced mathematics, complex code generation, creative writing, or multi-step logical reasoning. 
              More layers and wider dimensions allow the model to learn more sophisticated patterns and representations.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-blue-700 mb-2 flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              Speed / Efficiency
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              Measures how quickly the model can process inputs and generate responses. This includes both 
              latency (time to first token) and throughput (tokens per second). Fewer layers and smaller dimensions 
              mean less computation per token, resulting in faster inference. Speed is critical for real-time 
              applications, interactive chat, and scenarios where you need to process many requests quickly.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-red-700 mb-2 flex items-center gap-2">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              Memory / Size
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              Represents the computational resources required to run the model, including GPU/RAM memory, 
              storage for model weights, and the memory needed during inference to store intermediate calculations 
              (especially for the attention mechanism). Larger models with more layers and wider dimensions require 
              exponentially more memory. This affects deployment costs, hardware requirements, and the maximum 
              context length the model can handle.
            </p>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-slate-300">
          <p className="text-xs text-slate-600 italic mb-3">
            <strong>Note:</strong> The exact values and positions of reference models are approximate estimations 
            based on publicly available information and known architectural patterns. Actual specifications may vary 
            and are often not fully disclosed by model creators. This visualization is intended for educational 
            purposes to illustrate fundamental tradeoffs in model design.
          </p>
          
          <div className="bg-amber-50 border border-amber-200 rounded p-3">
            <h5 className="text-xs font-semibold text-amber-900 mb-2">⚠️ Data Source Disclaimer</h5>
            <p className="text-xs text-amber-800 leading-relaxed mb-2">
              The layer counts and dimensions shown for each model are <strong>estimated approximations</strong> based on:
            </p>
            <ul className="text-xs text-amber-800 space-y-1 ml-4 list-disc">
              <li>Publicly available research papers and technical documentation</li>
              <li>Community analysis and reverse engineering efforts</li>
              <li>Announced model sizes and parameter counts</li>
              <li>General architectural patterns typical for models of similar capabilities</li>
            </ul>
            <p className="text-xs text-amber-800 leading-relaxed mt-2">
              <strong>Model creators (Anthropic, OpenAI, Google, Meta, DeepSeek) typically do not disclose exact architectural details</strong> 
              such as precise layer counts or hidden dimensions for their production models. The values used here are 
              illustrative and should NOT be considered authoritative specifications. The relative positioning of models 
              demonstrates general tradeoff principles rather than exact technical measurements.
            </p>
            <p className="text-xs text-amber-800 leading-relaxed mt-2">
              If you have authoritative architectural information for any of these models, please note that this visualization 
              is for educational purposes only and may not reflect actual implementation details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelTradeoffGraph;
