# Ayman’s LogicLab

[![Build your first circuit in LogicLab. Two switches feed an AND gate and light a lamp.](logiclab.svg)](https://ayzonsmoke.github.io/aymans-logiclab/#build)

**[Open LogicLab](https://ayzonsmoke.github.io/aymans-logiclab/)** · [Build your first circuit](https://ayzonsmoke.github.io/aymans-logiclab/#build) · [Free build](https://ayzonsmoke.github.io/aymans-logiclab/#sandbox)

Start with a boat that needs a light. End by building a tiny arithmetic logic unit from individual gates. The first nine experiments give you a wired circuit to investigate. The remaining 36 missions start with an empty board.

## Make your first connection

1. Open [Your first wire](https://ayzonsmoke.github.io/aymans-logiclab/#build). Choose **+ Switch** and **+ Lamp**.
2. Tap the right pin of A, then the left pin of Light. Flip A and watch the signal travel.
3. Choose **Test all 2 cases**. Later missions test up to 64 input combinations. A failed test loads an input that breaks the design so you can trace it.
4. Use **Guide me step by step** for one worked route. Other designs count if they satisfy the mission and pass every case.

## Mission library

| Missions | Topic | What you’ll do |
|---|---|---|
| 01–09 | Guided experiments | Control a lighthouse and explore gate rules |
| 10–15 | First wires | Place parts, connect pins and split a signal |
| 16–21 | Combining rules | Build overrides, alarms and a voting circuit |
| 22–27 | Universal gates | Recreate familiar rules using only NAND or NOR |
| 28–33 | Routing | Select data, decode addresses and prioritise requests |
| 34–39 | Numbers and codes | Check parity, compare numbers and convert Gray code |
| 40–45 | Arithmetic | Wire adders, subtraction and a tiny two-mode ALU |

## Workshop controls

Drag a part to move it. Tap a wired input to unplug it. Tap a part’s name to inspect or remove it. **Layout** organises components by signal path. Use **Fit** to see a large circuit, then zoom in to wire individual pins. **Undo** restores a cleared board. A question mark means a signal is missing.

The [sandbox](https://ayzonsmoke.github.io/aymans-logiclab/#sandbox) supports free wiring and live truth tables for up to eight switches. Each mission and the sandbox save their own board in browser storage when available.

## Offline use and testing

Download [index.html](https://github.com/ayzonsmoke/aymans-logiclab/raw/refs/heads/main/index.html) and open it in a modern browser. The app has no external dependencies or build step.

Run `node test.cjs` with Node.js 20 or newer to check every example circuit against its independent target function across all 300 input cases.

LogicLab models combinational logic with binary values. It leaves out voltage, propagation delays and memory. It rejects feedback loops.
