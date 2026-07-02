import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, ArrowRight, RotateCcw, AlertTriangle, ArrowUp, ArrowDown, ArrowLeft, Award } from "lucide-react";
// @ts-ignore
import hackerPuzzleImg from "./assets/images/hacker_puzzle_1782797563155.jpg";

// Types for games
interface PuzzlePiece {
  correctId: number;
  currentId: number;
  content: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("Inicio");
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  // Juego step/stage states
  // Steps: "cinematic-1" | "cinematic-2" | "cinematic-black" | "cinematic-level1" | "lvl1-wordsearch" | 
  //        "cinematic-level2" | "lvl2-puzzle" | "cinematic-level3" | "lvl3-spot" | "cinematic-level4" | "lvl4-maze" | "reflection"
  const [juegoStep, setJuegoStep] = useState<string>("cinematic-1");

  // DIFICULTAD 1: Sopa de Letras State
  const wordSearchGrid = [
    ['R', 'O', 'S', 'T', 'R', 'O', 'X', 'Y'],
    ['I', 'A', 'P', 'Q', 'W', 'E', 'R', 'T'],
    ['A', 'U', 'D', 'I', 'O', 'Y', 'U', 'I'],
    ['E', 'N', 'G', 'A', 'Ñ', 'O', 'O', 'P'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', 'A'],
    ['D', 'E', 'E', 'P', 'F', 'A', 'K', 'E'],
    ['V', 'I', 'D', 'E', 'O', 'S', 'D', 'F'],
    ['F', 'I', 'L', 'T', 'R', 'O', 'G', 'H'],
  ];

  const wordDefinitions = [
    { name: "ROSTRO", coords: [[0,0], [0,1], [0,2], [0,3], [0,4], [0,5]] },
    { name: "IA", coords: [[1,0], [1,1]] },
    { name: "AUDIO", coords: [[2,0], [2,1], [2,2], [2,3], [2,4]] },
    { name: "ENGAÑO", coords: [[3,0], [3,1], [3,2], [3,3], [3,4], [3,5]] },
    { name: "DEEPFAKE", coords: [[5,0], [5,1], [5,2], [5,3], [5,4], [5,5], [5,6], [5,7]] },
    { name: "VIDEO", coords: [[6,0], [6,1], [6,2], [6,3], [6,4]] },
    { name: "FILTRO", coords: [[7,0], [7,1], [7,2], [7,3], [7,4], [7,5]] },
  ];

  const [selectedCells, setSelectedCells] = useState<[number, number][]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);

  // DIFICULTAD 2: Rompecabezas State
  // 3x3 Swap Puzzle of an AI Face structure
  const initialPieces: PuzzlePiece[] = [
    { correctId: 0, currentId: 0, content: "[ R-E-A-L ]" },
    { correctId: 1, currentId: 1, content: "[   👁️   ]" },
    { correctId: 2, currentId: 2, content: "[ R-E-A-L ]" },
    { correctId: 3, currentId: 3, content: "[  I . A  ]" },
    { correctId: 4, currentId: 4, content: "[   👃   ]" },
    { correctId: 5, currentId: 5, content: "[  I . A  ]" },
    { correctId: 6, currentId: 6, content: "[ F-A-K-E ]" },
    { correctId: 7, currentId: 7, content: "[   👄   ]" },
    { correctId: 8, currentId: 8, content: "[ F-A-K-E ]" },
  ];

  const [puzzlePieces, setPuzzlePieces] = useState<PuzzlePiece[]>([]);
  const [selectedPieceIndex, setSelectedPieceIndex] = useState<number | null>(null);

  // DIFICULTAD 3: Detecta el Deepfake State
  const [currentScenario, setCurrentScenario] = useState<number>(0);
  const [answersCorrect, setAnswersCorrect] = useState<boolean[]>([false, false, false]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  const scenarios = [
    {
      title: "Caso 1: El Video Político",
      desc: "Observas un video de un líder de opinión dando un comunicado urgente. Al pausar en primer plano, notas que las patillas de sus anteojos se fusionan de forma asimétrica con su piel y sus lóbulos cambian de forma al girar la cabeza.",
      options: ["REAL", "DEEPFAKE"],
      correct: "DEEPFAKE",
      explanation: "Los detalles minuciosos como anteojos, pendientes, texturas de piel asimétricas o parpadeos poco naturales son el talón de Aquiles de los algoritmos de IA generativa."
    },
    {
      title: "Caso 2: El Mensaje de Emergencia",
      desc: "Recibes un mensaje de voz de tu madre pidiéndote una transferencia bancaria urgente por un percance imprevisto. El timbre de voz es exacto, pero no usa sus pausas naturales ni sus palabras cotidianas, sonando extrañamente lineal.",
      options: ["REAL", "DEEPFAKE"],
      correct: "DEEPFAKE",
      explanation: "La clonación de voz por IA imita el tono perfectamente pero falla en capturar la prosodia, los modismos personales y los matices emocionales humanos."
    },
    {
      title: "Caso 3: Retrato de Estudio",
      desc: "Se publica el retrato oficial de un fotógrafo. Al analizarlo con detenimiento, las sombras proyectadas en el cuello coinciden con los focos, los reflejos en las córneas son simétricos y detallados, y ambas manos lucen dedos perfectos.",
      options: ["REAL", "DEEPFAKE"],
      correct: "REAL",
      explanation: "La física coherente de la luz y la representación anatómicamente perfecta de los dedos y reflejos oculares denotan un registro real libre de distorsiones de síntesis."
    }
  ];

  // DIFICULTAD 4: Laberinto State
  const mazeGrid = [
    [0, 0, 1, 0, 0, 0],
    [1, 0, 1, 0, 1, 0],
    [0, 0, 0, 0, 1, 0],
    [0, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 0],
    [1, 1, 0, 0, 0, 0],
  ];
  const [playerPos, setPlayerPos] = useState<{ r: number; c: number }>({ r: 0, c: 0 });
  const [mazeSolved, setMazeSolved] = useState<boolean>(false);

  // List of all five menu items exactly as requested
  const menuItems = ["Inicio", "Juego", "Conoce más", "Referencias", "Contenido Bonus"];

  // GAME CINEMATIC TIMING TRIGGERS
  useEffect(() => {
    if (activeTab === "Juego") {
      setJuegoStep("cinematic-1");
      
      // Step 1: "¿estás listo?"
      const t1 = setTimeout(() => {
        setJuegoStep("cinematic-2"); // "averiguemos de qué estás hecho" enters
      }, 2000);

      // Step 2: Fade to black
      const t2 = setTimeout(() => {
        setJuegoStep("cinematic-black");
      }, 4500);

      // Step 3: "Nivel 1" appears in black screen
      const t3 = setTimeout(() => {
        setJuegoStep("cinematic-level1");
      }, 5500);

      // Step 4: Level 1 Game starts
      const t4 = setTimeout(() => {
        setJuegoStep("lvl1-wordsearch");
        // Reset Wordsearch States
        setSelectedCells([]);
        setFoundWords([]);
      }, 7500);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
      };
    }
  }, [activeTab]);

  // INITIALIZE PUZZLE (LEVEL 2)
  const initPuzzle = () => {
    // Generate a scrambled version of puzzle pieces
    let scrambled: PuzzlePiece[] = [];
    let isSolved = true;
    
    // Scramble until it is guaranteed to be unsorted so they have a puzzle to solve
    while (isSolved) {
      const indices = [0, 1, 2, 3, 4, 5, 6, 7, 8].sort(() => Math.random() - 0.5);
      scrambled = indices.map((index, currentPos) => ({
        ...initialPieces[index],
        currentId: currentPos
      }));
      isSolved = scrambled.every((piece, i) => piece.correctId === i);
    }

    setPuzzlePieces(scrambled);
    setSelectedPieceIndex(null);
  };

  // Handle puzzle piece click for swap
  const handlePieceClick = (index: number) => {
    if (selectedPieceIndex === null) {
      setSelectedPieceIndex(index);
    } else {
      if (selectedPieceIndex === index) {
        setSelectedPieceIndex(null);
        return;
      }
      // Swap elements
      const newPieces = [...puzzlePieces];
      const temp = newPieces[selectedPieceIndex];
      newPieces[selectedPieceIndex] = { ...newPieces[index], currentId: selectedPieceIndex };
      newPieces[index] = { ...temp, currentId: index };

      setPuzzlePieces(newPieces);
      setSelectedPieceIndex(null);
    }
  };

  const isPuzzleSolved = puzzlePieces.length > 0 && puzzlePieces.every((piece, i) => piece.correctId === i);

  // LEVEL 2 TRANSITION
  const startLevel2 = () => {
    setJuegoStep("cinematic-level2");
    initPuzzle();
    setTimeout(() => {
      setJuegoStep("lvl2-puzzle");
    }, 2000);
  };

  // LEVEL 3 TRANSITION
  const startLevel3 = () => {
    setJuegoStep("cinematic-level3");
    setCurrentScenario(0);
    setAnswersCorrect([false, false, false]);
    setSelectedOption(null);
    setShowExplanation(false);
    setTimeout(() => {
      setJuegoStep("lvl3-spot");
    }, 2000);
  };

  // LEVEL 4 TRANSITION
  const startLevel4 = () => {
    setJuegoStep("cinematic-level4");
    setPlayerPos({ r: 0, c: 0 });
    setMazeSolved(false);
    setTimeout(() => {
      setJuegoStep("lvl4-maze");
    }, 2000);
  };

  // FINAL REFLECTION TRANSITION
  const startReflection = () => {
    setJuegoStep("reflection");
  };

  // Handle Word Search Cell Clicks
  const handleCellClick = (r: number, c: number) => {
    // Check if cell is already selected
    const index = selectedCells.findIndex(([row, col]) => row === r && col === c);
    let newSelected: [number, number][] = [];

    if (index > -1) {
      newSelected = selectedCells.filter((_, idx) => idx !== index);
    } else {
      newSelected = [...selectedCells, [r, c]];
    }
    setSelectedCells(newSelected);

    // Verify if new selection matches any word coords
    verifyWord(newSelected);
  };

  const verifyWord = (selected: [number, number][]) => {
    if (selected.length === 0) return;

    // Check if the coordinates set matches exactly any of the wordDefinitions
    for (const def of wordDefinitions) {
      if (foundWords.includes(def.name)) continue;

      if (selected.length === def.coords.length) {
        // Sort and compare coordinates
        const sortedSelected = [...selected].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        const sortedTarget = [...def.coords].sort((a, b) => a[0] - b[0] || a[1] - b[1]);

        const match = sortedSelected.every(
          (coord, idx) => coord[0] === sortedTarget[idx][0] && coord[1] === sortedTarget[idx][1]
        );

        if (match) {
          setFoundWords([...foundWords, def.name]);
          setSelectedCells([]); // clear active selection on match success
          return;
        }
      }
    }
  };

  // Helper to check if a cell is already part of a found/solved word
  const isCellInFoundWord = (r: number, c: number) => {
    return wordDefinitions.some(def => 
      foundWords.includes(def.name) && 
      def.coords.some(([row, col]) => row === r && col === c)
    );
  };

  // Helper to check if cell is actively selected
  const isCellSelected = (r: number, c: number) => {
    return selectedCells.some(([row, col]) => row === r && col === c);
  };

  // Handle option selection in Level 3 Spot-the-Deepfake
  const handleSelectOption = (opt: string) => {
    setSelectedOption(opt);
    setShowExplanation(true);
    if (opt === scenarios[currentScenario].correct) {
      const updated = [...answersCorrect];
      updated[currentScenario] = true;
      setAnswersCorrect(updated);
    }
  };

  const handleNextScenario = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentScenario < 2) {
      setCurrentScenario(prev => prev + 1);
    }
  };

  // Maze Navigation
  const movePlayer = (dr: number, dc: number) => {
    if (mazeSolved) return;
    const newR = playerPos.r + dr;
    const newC = playerPos.c + dc;

    // Check boundaries
    if (newR >= 0 && newR < 6 && newC >= 0 && newC < 6) {
      // Check wall
      if (mazeGrid[newR][newC] === 0) {
        setPlayerPos({ r: newR, c: newC });
        if (newR === 5 && newC === 5) {
          setMazeSolved(true);
        }
      }
    }
  };

  // Listen to keyboard for Maze
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (juegoStep !== "lvl4-maze" || mazeSolved) return;
      if (e.key === "ArrowUp") movePlayer(-1, 0);
      if (e.key === "ArrowDown") movePlayer(1, 0);
      if (e.key === "ArrowLeft") movePlayer(0, -1);
      if (e.key === "ArrowRight") movePlayer(0, 1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [playerPos, juegoStep, mazeSolved]);

  return (
    <div className="min-h-screen w-full bg-navy text-white selection:bg-white selection:text-navy flex flex-col justify-between p-6 md:p-12 relative font-serif overflow-hidden">
      
      {/* Subtle visual background grid to maintain minimal high-contrast texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* CENTRAL DISPLAY AREA */}
      <main className="flex-grow flex items-center justify-center z-10 py-12">
        <div className="w-full max-w-4xl text-center px-4">
          <AnimatePresence mode="wait">
            
            {activeTab === "Inicio" ? (
              <motion.div
                key="Inicio"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center space-y-6"
              >
                <div className="space-y-6">
                  <span className="text-xs uppercase tracking-[0.4em] text-white/50 block">PÁGINA INFORMATIVA</span>
                  
                  {/* Clickable Title that opens the central menu */}
                  <button
                    onClick={() => setIsMenuOpen(true)}
                    className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight uppercase leading-tight text-white hover:scale-102 transition-all cursor-pointer block glow-text-white focus:outline-none select-none text-center"
                    title="Haga clic para desplegar el Menú Central"
                  >
                    Escala del engaño
                  </button>

                  <div className="w-16 h-[1px] bg-white/30 mx-auto my-4" />
                  
                  {/* Subtitle */}
                  <p className="text-base sm:text-lg md:text-xl font-light tracking-wide italic text-white/80 max-w-xl mx-auto leading-relaxed">
                    "La inteligencia artificial confundida con la realidad"
                  </p>
                </div>
              </motion.div>
            ) : activeTab === "Juego" ? (
              
              /* INTERACTIVE MULTI-STAGE GAME ZONE */
              <motion.div
                key={`Juego-${juegoStep}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                {/* CINEMATIC 1: "¿estás listo?" */}
                {juegoStep === "cinematic-1" && (
                  <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center space-y-4">
                    <motion.h1 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1 }}
                      className="text-4xl sm:text-6xl font-bold tracking-widest uppercase italic"
                    >
                      ¿estás listo?
                    </motion.h1>
                  </div>
                )}

                {/* CINEMATIC 2: "averiguemos de qué estás hecho" joins */}
                {juegoStep === "cinematic-2" && (
                  <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center space-y-6">
                    <h1 className="text-4xl sm:text-6xl font-bold tracking-widest uppercase italic text-white/40">
                      ¿estás listo?
                    </h1>
                    <motion.h2 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1 }}
                      className="text-2xl sm:text-4xl font-bold tracking-wide uppercase italic text-white"
                    >
                      averiguemos de qué estás hecho
                    </motion.h2>
                  </div>
                )}

                {/* CINEMATIC BLACK (Smooth fade container overlay) */}
                {juegoStep === "cinematic-black" && (
                  <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
                    {/* Entirely pitch black frame */}
                  </div>
                )}

                {/* CINEMATIC LEVEL 1 SHOWING */}
                {juegoStep === "cinematic-level1" && (
                  <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
                    <motion.h1
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: [0, 1, 1, 0], scale: 1 }}
                      transition={{ duration: 2, times: [0, 0.2, 0.8, 1] }}
                      className="text-5xl font-bold tracking-widest text-white uppercase"
                    >
                      Nivel 1
                    </motion.h1>
                  </div>
                )}

                {/* DIFICULTAD 1: SOPA DE LETRAS */}
                {juegoStep === "lvl1-wordsearch" && (
                  <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-8 items-center justify-center py-4 text-left">
                    
                    {/* Letter Grid */}
                    <div className="space-y-4">
                      <div className="text-center md:text-left">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-mono block">DIFICULTAD 1</span>
                        <h2 className="text-3xl font-bold tracking-tight uppercase">Sopa de Letras</h2>
                        <p className="text-xs text-white/60 font-mono mt-1">Busca conceptos básicos haciendo clic sobre las letras de cada palabra.</p>
                      </div>

                      <div className="grid grid-cols-8 gap-1.5 p-3 bg-white/5 border border-white/10 select-none">
                        {wordSearchGrid.map((row, rIdx) => 
                          row.map((char, cIdx) => {
                            const isSelected = isCellSelected(rIdx, cIdx);
                            const isFound = isCellInFoundWord(rIdx, cIdx);

                            return (
                              <button
                                key={`${rIdx}-${cIdx}`}
                                onClick={() => handleCellClick(rIdx, cIdx)}
                                className={`w-8 h-8 sm:w-10 sm:h-10 text-base sm:text-lg font-bold font-mono transition-all duration-200 border cursor-pointer focus:outline-none flex items-center justify-center
                                  ${isFound 
                                    ? "bg-white text-navy border-white shadow-md scale-95" 
                                    : isSelected 
                                      ? "bg-blue-400 text-navy border-blue-400" 
                                      : "bg-transparent text-white border-white/10 hover:border-white/40 hover:bg-white/5"
                                  }`}
                              >
                                {char}
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>

                    {/* Word list status */}
                    <div className="w-full md:w-64 space-y-4 border border-white/10 bg-white/5 p-6 flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-bold tracking-wider font-mono uppercase text-white/70 mb-3 border-b border-white/10 pb-2">
                          Conceptos a encontrar:
                        </h3>
                        <div className="space-y-2">
                          {wordDefinitions.map((def) => {
                            const isSolved = foundWords.includes(def.name);
                            return (
                              <div 
                                key={def.name} 
                                className={`flex items-center justify-between text-xs sm:text-sm tracking-widest font-mono uppercase ${isSolved ? "line-through text-white/30" : "text-white/90 font-bold"}`}
                              >
                                <span>{def.name}</span>
                                {isSolved && <Check className="w-4 h-4 text-emerald-400" />}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        {foundWords.length === wordDefinitions.length ? (
                          <motion.button
                            initial={{ scale: 0.95 }}
                            animate={{ scale: 1 }}
                            onClick={startLevel2}
                            className="w-full bg-white text-navy hover:bg-white/90 font-bold tracking-widest py-3 px-4 text-xs uppercase flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none font-serif border-2 border-white"
                          >
                            Siguiente Nivel <ArrowRight className="w-4 h-4" />
                          </motion.button>
                        ) : (
                          <div className="text-[11px] text-white/40 font-mono uppercase leading-relaxed text-center">
                            Encuentra las {wordDefinitions.length} palabras ocultas para avanzar.
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                )}

                {/* CINEMATIC LEVEL 2 SHOWING */}
                {juegoStep === "cinematic-level2" && (
                  <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
                    <motion.h1
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: [0, 1, 1, 0], scale: 1 }}
                      transition={{ duration: 2, times: [0, 0.2, 0.8, 1] }}
                      className="text-5xl font-bold tracking-widest text-white uppercase"
                    >
                      Nivel 2
                    </motion.h1>
                  </div>
                )}

                {/* DIFICULTAD 2: ROMPECABEZAS (SWAP PUZZLE) */}
                {juegoStep === "lvl2-puzzle" && (
                  <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-8 items-center justify-center py-4 text-left">
                    
                    {/* Grid Canvas */}
                    <div className="space-y-4">
                      <div className="text-center md:text-left">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-mono block">DIFICULTAD 2</span>
                        <h2 className="text-3xl font-bold tracking-tight uppercase">Rompecabezas Facial</h2>
                        <p className="text-xs text-white/60 font-mono mt-1">
                          La IA altera rasgos y caras. Intercambia las piezas haciendo clic para reconstruir el rostro simétrico.
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5 p-2 bg-navy border border-white/10 w-72 sm:w-80 aspect-square shadow-2xl relative">
                        {puzzlePieces.map((piece, idx) => {
                          const isSelected = selectedPieceIndex === idx;
                          const isCorrect = piece.correctId === idx;
                          const xPos = (piece.correctId % 3) * 50;
                          const yPos = Math.floor(piece.correctId / 3) * 50;

                          return (
                            <button
                              key={`${piece.correctId}-${idx}`}
                              onClick={() => handlePieceClick(idx)}
                              style={{
                                backgroundImage: `url(${hackerPuzzleImg})`,
                                backgroundSize: "300% 300%",
                                backgroundPosition: `${xPos}% ${yPos}%`,
                              }}
                              className={`aspect-square relative overflow-hidden transition-all duration-300 focus:outline-none cursor-pointer border-2
                                ${isSelected 
                                  ? "border-blue-400 scale-105 z-10 shadow-[0_0_15px_rgba(96,165,250,0.6)]" 
                                  : isCorrect 
                                    ? "border-emerald-500/60" 
                                    : "border-white/20 hover:border-white/60"
                                }`}
                            >
                              {/* Overlay when selected */}
                              {isSelected && (
                                <div className="absolute inset-0 bg-blue-500/20 mix-blend-color" />
                              )}
                              
                              {/* Label POS */}
                              <div className="absolute bottom-1 left-1 bg-black/70 text-[8px] font-mono text-white/80 px-1 py-0.5 rounded-sm select-none">
                                P{idx + 1}
                              </div>

                              {/* Tiny check mark on correct spot */}
                              {isCorrect && (
                                <div className="absolute top-1 right-1 bg-emerald-500 text-white rounded-full p-0.5 shadow-md">
                                  <Check className="w-2.5 h-2.5" />
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Reference Map and Actions */}
                    <div className="w-full md:w-64 space-y-4 border border-white/10 bg-white/5 p-6 flex flex-col justify-between">
                      <div className="space-y-3">
                        <h3 className="text-sm font-bold tracking-wider font-mono uppercase text-white/70 border-b border-white/10 pb-2">
                          Guía de Alineación:
                        </h3>
                        
                        {/* Miniature image visualization */}
                        <div className="relative w-36 aspect-square mx-auto border border-white/20 bg-black/40 overflow-hidden shadow-lg">
                          <img
                            src={hackerPuzzleImg}
                            alt="Guía del Rompecabezas"
                            className="w-full h-full object-cover opacity-80"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-navy/15 mix-blend-color" />
                          <div className="absolute bottom-1 left-0 right-0 text-center bg-black/60 text-[9px] font-mono py-0.5 text-white/80 tracking-widest uppercase">
                            IMAGEN FINAL
                          </div>
                        </div>

                        <p className="text-[11px] text-white/50 leading-relaxed font-mono uppercase">
                          Haz clic en una pieza, luego en otra para intercambiarlas de lugar.
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        {isPuzzleSolved ? (
                          <motion.button
                            initial={{ scale: 0.95 }}
                            animate={{ scale: 1 }}
                            onClick={startLevel3}
                            className="w-full bg-white text-navy hover:bg-white/90 font-bold tracking-widest py-3 px-4 text-xs uppercase flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none font-serif border-2 border-white"
                          >
                            Siguiente Nivel <ArrowRight className="w-4 h-4" />
                          </motion.button>
                        ) : (
                          <div className="flex flex-col gap-2">
                            <div className="text-[11px] text-white/40 font-mono uppercase leading-relaxed text-center">
                              Alinea todos los bloques para revelar el procesamiento simétrico.
                            </div>
                            <button
                              onClick={initPuzzle}
                              className="text-xs font-mono text-center text-white/60 hover:text-white underline uppercase cursor-pointer"
                            >
                              Mezclar otra vez
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                )}

                {/* CINEMATIC LEVEL 3 SHOWING */}
                {juegoStep === "cinematic-level3" && (
                  <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
                    <motion.h1
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: [0, 1, 1, 0], scale: 1 }}
                      transition={{ duration: 2, times: [0, 0.2, 0.8, 1] }}
                      className="text-5xl font-bold tracking-widest text-white uppercase"
                    >
                      Nivel 3
                    </motion.h1>
                  </div>
                )}

                {/* DIFICULTAD 3: DETECTA EL DEEPFAKE */}
                {juegoStep === "lvl3-spot" && (
                  <div className="max-w-2xl mx-auto py-4 text-left space-y-6">
                    <div className="text-center">
                      <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-mono block">DIFICULTAD 3</span>
                      <h2 className="text-3xl font-bold tracking-tight uppercase">Detecta el Deepfake</h2>
                      <p className="text-xs text-white/60 font-mono mt-1">Aplica tu pensamiento crítico analizando las siguientes anomalías digitales.</p>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-6 space-y-4">
                      <div className="flex justify-between items-center border-b border-white/10 pb-2">
                        <span className="text-xs font-mono uppercase text-white/50 tracking-wider">
                          Escenario {currentScenario + 1} de 3
                        </span>
                        <div className="flex gap-1.5">
                          {answersCorrect.map((status, i) => (
                            <div 
                              key={i} 
                              className={`w-2.5 h-2.5 rounded-full ${i === currentScenario ? "bg-white border border-white" : status ? "bg-emerald-400" : "bg-white/15"}`} 
                            />
                          ))}
                        </div>
                      </div>

                      <h3 className="text-xl font-bold tracking-tight">{scenarios[currentScenario].title}</h3>
                      <p className="text-sm font-light leading-relaxed italic text-white/80">
                        "{scenarios[currentScenario].desc}"
                      </p>

                      <div className="grid grid-cols-2 gap-4 pt-4">
                        {scenarios[currentScenario].options.map((opt) => {
                          const isSelected = selectedOption === opt;
                          return (
                            <button
                              key={opt}
                              disabled={showExplanation}
                              onClick={() => handleSelectOption(opt)}
                              className={`py-3 text-xs tracking-widest font-mono font-bold uppercase transition-all duration-300 focus:outline-none border-2
                                ${isSelected 
                                  ? opt === scenarios[currentScenario].correct 
                                    ? "bg-emerald-500 border-emerald-500 text-white" 
                                    : "bg-red-500 border-red-500 text-white"
                                  : showExplanation
                                    ? "opacity-40 border-white/10 text-white/40 cursor-not-allowed"
                                    : "bg-transparent hover:bg-white hover:text-navy border-white cursor-pointer"
                                }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      <AnimatePresence>
                        {showExplanation && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 border-t border-white/10 bg-white/5 text-xs tracking-wide leading-relaxed space-y-2 mt-4"
                          >
                            <span className="font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                              {selectedOption === scenarios[currentScenario].correct ? (
                                <span className="text-emerald-400">✓ CORRECTO.</span>
                              ) : (
                                <span className="text-red-400">✗ INCORRECTO.</span>
                              )}
                              ¿Por qué?
                            </span>
                            <p className="text-white/80">{scenarios[currentScenario].explanation}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="flex justify-end">
                      {showExplanation && (
                        currentScenario < 2 ? (
                          <button
                            onClick={handleNextScenario}
                            className="bg-white text-navy hover:bg-white/90 font-bold font-serif tracking-widest py-3 px-6 text-xs uppercase flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none border-2 border-white"
                          >
                            Siguiente Caso <ArrowRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={startLevel4}
                            className="bg-white text-navy hover:bg-white/90 font-bold font-serif tracking-widest py-3 px-6 text-xs uppercase flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none border-2 border-white"
                          >
                            Continuar al Nivel 4 <ArrowRight className="w-4 h-4" />
                          </button>
                        )
                      )}
                    </div>

                  </div>
                )}

                {/* CINEMATIC LEVEL 4 SHOWING */}
                {juegoStep === "cinematic-level4" && (
                  <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
                    <motion.h1
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: [0, 1, 1, 0], scale: 1 }}
                      transition={{ duration: 2, times: [0, 0.2, 0.8, 1] }}
                      className="text-5xl font-bold tracking-widest text-white uppercase"
                    >
                      Nivel 4
                    </motion.h1>
                  </div>
                )}

                {/* DIFICULTAD 4: LABERINTO */}
                {juegoStep === "lvl4-maze" && (
                  <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-8 items-center justify-center py-4 text-left">
                    
                    {/* Maze Grid */}
                    <div className="space-y-4">
                      <div className="text-center md:text-left">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-mono block">DIFICULTAD 4</span>
                        <h2 className="text-3xl font-bold tracking-tight uppercase">El Laberinto del Algoritmo</h2>
                        <p className="text-xs text-white/60 font-mono mt-1">
                          Navega desde INICIO (arriba izquierda) hasta SALIDA (abajo derecha).
                        </p>
                      </div>

                      <div className="grid grid-cols-6 gap-1 bg-white/5 border border-white/10 p-3 w-64 sm:w-72 aspect-square relative">
                        {mazeGrid.map((row, rIdx) => 
                          row.map((val, cIdx) => {
                            const isPlayer = playerPos.r === rIdx && playerPos.c === cIdx;
                            const isStart = rIdx === 0 && cIdx === 0;
                            const isEnd = rIdx === 5 && cIdx === 5;
                            const isWall = val === 1;

                            return (
                              <div
                                key={`${rIdx}-${cIdx}`}
                                className={`aspect-square flex items-center justify-center text-[10px] font-mono border transition-all duration-300
                                  ${isPlayer 
                                    ? "bg-blue-400 text-navy border-blue-400 font-bold scale-105 shadow-md" 
                                    : isWall 
                                      ? "bg-white/10 border-white/5" 
                                      : isEnd
                                        ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-300 font-bold"
                                        : isStart
                                          ? "bg-white/5 border-white/20 text-white/40"
                                          : "bg-transparent border-white/5"
                                  }`}
                              >
                                {isPlayer ? "●" : isEnd ? "SALIDA" : isStart ? "INICIO" : isWall ? "█" : ""}
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>

                    {/* Controller Buttons and Info text */}
                    <div className="w-full md:w-80 space-y-4 border border-white/10 bg-white/5 p-6 flex flex-col justify-between">
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold tracking-wider font-mono uppercase text-white/70 border-b border-white/10 pb-2">
                          Controles / Información:
                        </h3>

                        {/* Mobile and iframe-safe Navigation Pad */}
                        <div className="flex flex-col items-center space-y-2">
                          <button 
                            onClick={() => movePlayer(-1, 0)}
                            className="p-2 border border-white/20 hover:border-white hover:bg-white/5 transition-all text-white cursor-pointer rounded-none focus:outline-none"
                            title="Mover Arriba"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => movePlayer(0, -1)}
                              className="p-2 border border-white/20 hover:border-white hover:bg-white/5 transition-all text-white cursor-pointer rounded-none focus:outline-none"
                              title="Mover Izquierda"
                            >
                              <ArrowLeft className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => movePlayer(1, 0)}
                              className="p-2 border border-white/20 hover:border-white hover:bg-white/5 transition-all text-white cursor-pointer rounded-none focus:outline-none"
                              title="Mover Abajo"
                            >
                              <ArrowDown className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => movePlayer(0, 1)}
                              className="p-2 border border-white/20 hover:border-white hover:bg-white/5 transition-all text-white cursor-pointer rounded-none focus:outline-none"
                              title="Mover Derecha"
                            >
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 mt-1">Usa los botones o las flechas de tu teclado</span>
                        </div>

                        {mazeSolved && (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white/5 border border-white/15 p-4 space-y-2"
                          >
                            <span className="text-emerald-400 font-bold uppercase tracking-wider text-xs font-mono">
                              ✓ Algoritmo Descifrado.
                            </span>
                            <p className="text-[11px] text-white/80 leading-relaxed font-mono uppercase">
                              La tecnología generativa descompone miles de imágenes y audios para reconstruir sintéticamente rostros y voces con modelos GAN. El engaño se disipa en los detalles ínfimos que tú logras examinar.
                            </p>
                          </motion.div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        {mazeSolved ? (
                          <motion.button
                            initial={{ scale: 0.95 }}
                            animate={{ scale: 1 }}
                            onClick={startReflection}
                            className="w-full bg-white text-navy hover:bg-white/90 font-bold tracking-widest py-3 px-4 text-xs uppercase flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none font-serif border-2 border-white"
                          >
                            Finalizar Dinámicas <Award className="w-4 h-4" />
                          </motion.button>
                        ) : (
                          <div className="text-[11px] text-white/40 font-mono uppercase leading-relaxed text-center">
                            Guiar el bloque hasta la meta para completar el nivel final.
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                )}

                {/* FINAL REFLECTION & BACK TO START */}
                {juegoStep === "reflection" && (
                  <div className="max-w-2xl mx-auto flex flex-col items-center justify-center space-y-8 py-8">
                    <span className="text-xs uppercase tracking-[0.4em] text-white/50 font-mono">REFLEXIÓN COMPARTIDA</span>
                    
                    <h2 className="text-3xl sm:text-5xl font-bold tracking-tight uppercase max-w-xl leading-tight">
                      Cuestionar para Comprender
                    </h2>

                    <div className="w-16 h-[1px] bg-white/30 mx-auto" />

                    <p className="text-base sm:text-lg font-light tracking-wide italic text-white/90 leading-relaxed max-w-xl">
                      "Has completado la Escala del Engaño. La tecnología evoluciona a un ritmo sin precedentes; lo que vemos y oímos ya no es prueba inequívoca de la realidad. Tu escudo digital no es un software externo, sino tu pensamiento crítico, tu legítima duda y tu sensatez antes de compartir."
                    </p>

                    <button
                      onClick={() => {
                        setActiveTab("Inicio");
                      }}
                      className="bg-white text-navy hover:bg-white/90 font-bold font-serif tracking-widest py-4 px-10 text-xs uppercase flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none border-2 border-white mt-4"
                    >
                      Seguir explorando
                    </button>
                  </div>
                )}

              </motion.div>
            ) : (
              
              /* OTHER SIMPLE BLANK MENU SUB-SECTIONS (Conoce más, Referencias, Contenido Bonus) */
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center space-y-6"
              >
                <div className="space-y-6">
                  {/* Title of the tab - clickable to open central menu */}
                  <button
                    onClick={() => setIsMenuOpen(true)}
                    className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight uppercase leading-tight text-white hover:scale-102 transition-all cursor-pointer block glow-text-white focus:outline-none select-none text-center"
                    title="Haga clic para abrir el Menú"
                  >
                    {activeTab}
                  </button>

                  <div className="w-16 h-[1px] bg-white/20 mx-auto my-4" />
                  
                  {activeTab === "Contenido Bonus" ? (
                    <div className="pt-4">
                      <a
                        href="https://canva.link/crnqog7v7292muz"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-base sm:text-lg font-bold tracking-widest text-white border-2 border-white hover:bg-white hover:text-navy px-8 py-3 transition-all duration-300 uppercase font-serif"
                      >
                        Ver Recurso en Canva
                      </a>
                    </div>
                  ) : (
                    <p className="text-[10px] sm:text-xs font-mono tracking-[0.3em] text-white/40 uppercase">
                      [ Sin contenido adicional • Haz clic sobre el título para volver al menú ]
                    </p>
                  )}
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="w-full flex flex-col sm:flex-row justify-end items-center z-20 border-t border-white/10 pt-4 text-xs select-none">
        <div className="text-white/40 font-mono text-[10px] tracking-widest">
          TIMES NEW ROMAN font • © {new Date().getFullYear()} ESCALA DEL ENGAÑO
        </div>
      </footer>

      {/* DEPLOYED CENTRAL MENU OVERLAY */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="full-screen-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-navy z-50 flex items-center justify-center p-6 text-white"
          >
            {/* Elegant geometric frame lines */}
            <div className="absolute inset-8 border border-white/10 pointer-events-none" />

            {/* Close button in top-right */}
            <button
              id="close-menu-button"
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-8 right-8 text-white/80 hover:text-white p-2 border border-white/10 hover:border-white transition-all cursor-pointer focus:outline-none group"
              title="Cerrar Menú"
            >
              <X className="w-6 h-6 group-hover:rotate-90 transition-transform" />
            </button>

            {/* Centered menu options */}
            <div className="flex flex-col items-center justify-center space-y-6 text-center select-none z-10">
              
              <span className="text-xs uppercase tracking-[0.4em] text-white/50 font-mono mb-4 block">
                SELECCIONES DEL MENÚ
              </span>

              <nav className="space-y-4">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <button
                      onClick={() => {
                        setActiveTab(item);
                        setIsMenuOpen(false);
                      }}
                      className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight cursor-pointer block glow-text-white text-white hover:scale-105 active:scale-95 transition-all px-6 py-2 uppercase font-serif focus:outline-none"
                    >
                      {item}
                    </button>
                  </motion.div>
                ))}
              </nav>

              <div className="text-white/30 text-[10px] font-mono uppercase tracking-[0.2em] mt-8">
                * Al desplegar las pestañas no habrá nada de información
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
