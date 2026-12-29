# Ayman’s LogicLab

**[Play LogicLab in your browser](https://ayzonsmoke.github.io/aymans-logiclab/)**

A fishing boat needs a light. Flip the switch, follow the signal and discover how a computer makes decisions.

## Nine missions

- **First signals** — Switch a lighthouse on and off, then make it respond to darkness.
- **Logic gates** — Coordinate two keepers, handle distress calls, control a narrow channel and track supplies. Compare AND, OR, XOR and NAND.
- **Circuit design** — Detect a radio outage, compare codes and build a half adder. The tester checks every input pair and shows the first case that breaks your design.

Each mission ends with a short reasoning question. In the sandbox, choose a gate and watch the matching truth table row as you change the inputs. The field guide explains each rule.

## Run offline

Download [index.html](https://github.com/ayzonsmoke/aymans-logiclab/raw/refs/heads/main/index.html) and open it in a modern browser. No build step or dependencies. Completed missions are stored locally when browser storage is available.

## Check your adder

Read the twos lamp before the ones lamp.

| A | B | Twos | Ones | Total |
|---|---|------|------|-------|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 | 2 |

The simulation models binary logic. Wires show signal values and direction. It omits voltage, current and propagation delays.
