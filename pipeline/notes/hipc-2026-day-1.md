---
title: 'HiPC 2026 day 1: quantum HPC and AI network tutorials'
status: used
used_in: hipc-2026-day-1-quantum-hpc-arise-tutorials
---

## What I did

Day 1 of HiPC 2026 in Bengaluru, 16 December 2026. No main-track talks that day, only workshops and tutorials. I spent it in two tutorials: IBM Quantum's quantum HPC tutorial in the morning and ARISE (simulating AI cluster networks) in the afternoon, both at the Radisson Blu on Outer Ring Road, Marathahalli, in the Victoria banquet hall. I got there before 8, and the hall was still empty at quarter to nine. In the evening I stayed for the Student Research Symposium (SRS) keynote at 6:45 PM.

I'm at HiPC because our SRS paper was accepted. That part comes later in the week.

## Environment

Conference tutorials, not my own machine. Which environment I used for the hands-on parts is not recorded.

## Morning: IBM's quantum HPC tutorial (my notes)

- Shesha Raghunathan opened with where quantum computing stands: IBM aiming for a fault-tolerant machine by 2029 (IBM Quantum Starling, 200 qubits, 100 million gates). Framing all morning: quantum as a co-processor next to HPC, tightly integrated, not a replacement.
- Nick Brønn: quantum chemistry "not as an accelerator but as a new way of computing". Software stack (Qiskit SDK, functions catalog, addons), a Qiskit plugin for Slurm, the Qiskit pattern (map, optimize, execute, post-process), SQD variants (open-loop, closed-loop, partial), and a distributed version his slide put at about 33x faster. CHECK: faster than what?
- Aaryav Mishra, chemistry hands-on: mapped the problem with ffsim, built a 48-qubit circuit, transpiled with ffsim's pass manager, ran it with Qiskit Runtime's Sampler. Same code runs on a simulator, fake backend or real hardware. The notebook sent it to ibm_kingston with 10,000 shots, about 5 seconds of QPU time, then post-processed with qiskit-addon-sqd. CHECK: was it my own job or the demo? qBraid or my laptop?
- Ritajit Majumdar, optimization: dense graphs don't fit sparse hardware, so shrink, sample and repair. MinLA reorders vertices so more edges fall inside a band the chip can handle, run the widest band that fits the gate budget, choose angles classically, repair samples on the full graph and score them. CHECK: my notes list "CPLEX (481, 4390 s)", "Big Crunch (481, 33.5 s) (Better)", "QAOA workflow (45 s, 48?)" and a hands-on score of "253". Unclear what these are.
- No takeaway given for this session.

## Afternoon: ARISE (my notes)

- Halfway through by 4 PM, right as the hands-on block started.
- First half: why the network matters for AI training. RDMA as the successor to TCP and UDP for this traffic, RoCE as Meta runs it, and newer designs meant to replace standard RoCEv2 for million-GPU clusters on ordinary Ethernet. CHECK: my notes don't name this protocol.
- Rack-scale systems: the same 72 GPUs in an NVIDIA GB300 NVL72 and in AMD's Helios; topologies like Google's torus.
- A line I copied down about simulators: "there is no universally best fidelity: it depends on what you want to discover".
- Tensor and expert parallelism; collectives (AllReduce, Broadcast, AllGather, ReduceScatter, AllToAll); the RoCE stack next to InfiniBand's; why a two-tier Clos (leaf-spine) network gives many equal-cost paths between two GPUs.
- Rinku Shah closed with research directions, including KV cache and remote memory for inference. Her slide: "More Bandwidth Is Not Always the Answer! ... Optimize the critical path, not merely the link!"
- STILL MISSING: the hands-on itself (which simulator, what topology, what I measured).

## Evening: SRS keynote (my notes)

T. K. Satish Kumar (University of Southern California), "The Power of Representation: Problem-Solving through Embeddings". I stayed for it. Closing slides listed where embeddings have worked, including FastMap for graphs and FastMapSVM.

## What's next

Our SRS paper: "Characterizing Performance Recovery After Transient GPU Resource Interference", by Ujwal Kitchloo, Aman Verma, Shreesh Kolhatkar, me and Amit Joshi, all from COEP Technological University. Three more days to go.

## Numbers

Only the ones above, from the speakers' slides and the tutorial notebook. I measured nothing that is recorded here.

## What surprised me

Not recorded. Do not write a takeaway or opinion in my voice.

## Corrections found while checking public sources (16 Dec)

- The 10,000-shot, about 5 s run on ibm_kingston is in the Max-Cut notebook, not the chemistry one. The chemistry notebook's saved run used 300,000 shots.
- "CPLEX (481, 4390 s)" and "Big Crunch (481, 33.5 s)" are CPLEX 22.2 (cut 451, 4390.1 s) and BiqCrunch (cut 451, 33.5 s) in the notebook's benchmark table.
- "33x faster": not in any public page or paper abstract fetched. It is on a tutorial slide marked "do not distribute externally", so it stays out of the post.
- "253" and the unnamed RoCEv2 replacement: not confirmed. Leave out.

## Sources in the draft

- https://hipc.org/advance
- https://hipc.org/?p=3464
- https://ritajitmajumdar1.github.io/quantum-hipc2026/
- https://github.com/ritajitmajumdar1/quantum-hipc2026
- https://marvellembeddedprocessors.github.io/arise/
- https://hipc.org/?p=3453

## Photos

Credit "Photo: Viraj Nalbalwar". Leave out IMG_20261216_092535, any IBM slide with a "do not distribute externally" footer, IMG_20261216_161905 (hub IP and login steps), IMG_20261216_182826 and other workshop posters. If using the badge photo IMG_20261216_085548, crop or blur the badge number.
