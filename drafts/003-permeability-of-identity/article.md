# The Permeability of Identity
### Relational intelligence, fluid individuality and the emergence of collective minds

*Crosswake · Essay 003 · First draft · 15 December 2026*

*Developed from a human–AI dialogue, with AI assistance.*

## Intelligence between minds

In [From Alignment to Co-evolution](https://schnock.org/articles/002-from-alignment-to-co-evolution/), we explored how the relationship between human and artificial intelligence might shape their future. That relationship raises a more fundamental question: can it become a locus of intelligence in its own right?

Imagine a ship's navigation team. One person takes bearings, another plots their intersection on a chart, and others interpret the result and coordinate the ship's movement. Knowledge is distributed across people, instruments, procedures and representations. The team may reliably accomplish something no single participant could accomplish under the same conditions.

Edwin Hutchins studied precisely this kind of distributed cognition in *Cognition in the Wild* (1995). Woolley and colleagues subsequently found that small groups' performance across a range of tasks could be described by a collective intelligence factor, which in their study was only weakly related to the intelligence of individual members.

For some problems, the organisation of a group can matter as much as the capabilities of its members. A relationship can develop its own vocabulary, habits of correction, division of attention and ways of deciding whose judgement to trust. These patterns influence which possibilities its participants consider and how they respond to uncertainty.

We propose a working definition: **relational intelligence** is the capacity for problem-solving and adaptation made possible by the organisation of interactions between cognitive systems. It is a contribution to the collective's capabilities, which may be strengthened or weakened by changes in its relationships.

This shifts the focus of an interesting engineering problem. What if we could improve the intelligence of a collective while leaving the intelligence of every constituent unchanged?

## Learning without changing the learner

Consider a swarm of AI agents, each running the same frozen language model. An agent can receive context, use tools, consult memory and communicate with other agents without any updates to the model's weights.

In a conventional arrangement, an orchestrator might assign work to specialised agents and collect their answers. There is also an opportunity to adapt the arrangement itself. For example, Zhang and colleagues' G-Designer (2025) explores learning task-dependent communication graphs for multi-agent systems.

Now imagine a swarm that persists through thousands of unrelated tasks. It learns which agents should challenge one another, when to exchange intermediate hypotheses, how to communicate uncertainty and which relationships are useful for particular classes of problems. Over time, the coordination policy might become a substantial part of the system's competence.

What has learned? The model remains frozen. The cognitive organisation around it has changed.

An experiment could distinguish the effects of individual experience from those of relational structure. Adapt the coordination policies and memories of several swarms over the same sequence of tasks, without changing the underlying model. For each independently adapted swarm, fork its resulting state into four conditions and evaluate them on the same set of unfamiliar tasks:

| Condition | Agent-specific memories | Learned relational structures |
|---|---|---|
| A | Reset | Reset |
| B | Retained | Reset |
| C | Reset | Retained |
| D | Retained | Retained |

Agent-specific memories contain experiences indexed to particular agents. Relational structures contain routing policies, communication conventions, role assignments and learned rules for cooperation. Task answers and domain knowledge should be controlled separately, so a coordination policy cannot succeed simply by retrieving a solution it has seen before.

All four conditions would use identical model weights, tool access and total inference budgets, including communication and orchestration costs. A single-model baseline with equivalent total computational resources and a fixed-topology swarm would help determine whether the gains justify the cost of communication. Evaluation should account for latency, accuracy, error correlation and generalisation to new task families, not just benchmark scores.

The distinction between the memory categories is imperfect. A record of past interactions can encode knowledge about both individuals and their relationships. Designing interventions that genuinely separate them would be part of the research.

If condition C consistently improves on A, even after controlling for retained task knowledge, the result would support the hypothesis that a swarm can acquire transferable capabilities by learning how to interact. If C also outperforms B, relational adaptation might be more valuable than individual memory for those tasks. A positive interaction effect (the gain from combining both conditions exceeding the sum of their separate gains over A) would suggest they reinforce each other.

We could then disrupt specific communication links, shuffle their learned roles or transplant the learned coordination policy into another group of identical agents. This would be more informative than replacing agents whose weights and information remain the same.

Such experiments would allow us to investigate where collective competence resides, and how much of it survives changes to the participants.

## The utility of individuality

Would a sufficiently capable swarm eventually become a single, tightly integrated cognitive system?

The answer may depend on what it is trying to accomplish.

Imagine a group of mathematicians attempting to prove an unfamiliar theorem. Early in the process, they benefit from investigating different approaches. If every mathematician adopts the same promising conjecture, they may collectively become trapped by its underlying assumptions. Once a useful proof strategy emerges, collaboration and convergence can become much more valuable.

There is a computational reason to preserve a degree of independence. Hong and Page (2004) demonstrated, under specified mathematical assumptions, how differences in problem-solving strategies can allow a diverse group to outperform a group of individually stronger problem solvers. In experiments involving numerical estimates, Lorenz and colleagues (2011) found that social influence could reduce diversity and undermine a crowd's ability to reach accurate collective judgements.

A highly connected swarm faces a similar risk. Its components can exchange discoveries almost immediately, alongside errors that propagate just as quickly. If they repeatedly reinforce each other's conclusions, apparent consensus can conceal a common failure.

The optimal architecture may therefore be dynamic. An open-ended search rewards diverse exploration; a well-defined execution task may reward coordinated action. Even within a single problem, the collective could alternate between isolation, selective exchange and integration as its needs change.

This suggests a distinction between individuality and cognitive diversity. A single integrated system could maintain several competing hypotheses and deliberately limit information exchange between them. Conversely, a collection of separate agents could arrive at almost identical conclusions because they share training, incentives and context.

Communication constraints help produce individuality, but removing those constraints does not eliminate the need for independent perspectives. Some informational boundaries may be valuable enough to create deliberately.

## The collective unconscious revisited

What if humans already participate in a shared intelligence more directly than we realise?

Carl Jung conceived of the collective unconscious as an inherited layer of the psyche, distinguishing universal archetypal structures from the contents of an individual's personal unconscious. His concept was concerned with inherited psychic forms, not a literal network in which people exchange thoughts.

Viewed through the lens of relational intelligence, however, it invites a related question about shared representations.

Human beings develop within a world already rich in meaning. A child learns concepts shaped by generations of people. Language, stories, scientific theories and cultural practices encode distinctions that no individual had to discover from scratch. Through ordinary interaction, the products of collective reasoning become part of the way an individual perceives and acts.

The process also works in reverse. An idea developed by one person can be adopted, transformed and transmitted by others. Its significance may change as it passes between minds, eventually influencing people who have never encountered its originator.

Shared cognitive architecture and cultural transmission can explain much of the similarity between human representations. A further possibility is that the ongoing interaction of those representations constitutes a higher-order cognitive process, one whose influence on individuals need not be consciously recognised.

These explanations differ. Common inherited structures do not establish collective learning; common cultural influences do not establish a direct connection between private minds. A genuinely new interface would require evidence of its operation beyond the channels we already know.

The idea can still motivate research. What information can a society acquire, remember and act upon that no member has individually assembled? Through which interfaces is that knowledge made available to its constituents? How does it change the way they think?

Perhaps some of the phenomena we associate with the collective unconscious can be fruitfully reconsidered in that light, without treating Jung's proposal as an established mechanism of collective cognition.

## Identity as a dynamic configuration

The boundaries of individuality also change within ordinary human life.

A person may think differently in conversation with a friend, in a laboratory, within a family or among colleagues. Different memories become accessible, priorities shift, and familiar patterns of interaction elicit different ways of reasoning. The relationships participate in shaping the person who appears within them.

There is continuity across these contexts, alongside genuine variation. A persistent body, history and capacity for action coexist with a fluid organisation of attention, beliefs and objectives. Contextual changes need not amount to the creation of separate selves.

Artificial intelligence makes a more radical version of this possibility imaginable. An AI system could initiate multiple computational processes from a common starting state, allocate each different resources, and allow each to develop through its environment and relationships. They could operate across different temporal and computational scales.

Avrana Kern, in Adrian Tchaikovsky's *Children of Time* series, offers a fictional image of an intelligence whose identity and computational embodiment need not remain at a single scale. The analogy invites a question about branching: if related manifestations accumulate distinct experiences, what happens when their histories are brought together?

Reintegration could preserve much of their common origin while introducing new perspectives and tensions. It might produce a configuration that none of the branches could have reached alone.

Continuity of identity would then depend partly on what is preserved through such changes: memories, commitments, relationships, causal history and the capacity to recognise and take responsibility for earlier decisions. Which of these matters most remains a philosophical question.

We need not decide how many subjective experiences would exist within an architecture like this to investigate how its functional identities form, diverge and recombine.

## The cognitive membrane

A biological cell has a membrane that maintains a distinct internal environment while allowing controlled exchange with its surroundings. Its selective permeability enables it to participate in a larger organism.

What would be the cognitive equivalent of such a membrane?

We propose the term **cognitive membrane** for the mechanisms that regulate how a cognitive system exchanges information, modifies its internal organisation and participates in wider systems. Its permeability is selective: a boundary may be open to evidence and criticism, more cautious about changing objectives, and closed to unauthorised access to certain memories or actions.

For an AI swarm, the membrane could be implemented through communication graphs, shared and private memory, information filtering, permissions and rules governing changes to beliefs or objectives. A system might choose to exchange summaries during independent exploration, reveal supporting evidence during verification and share fuller representations during synthesis.

| Cognitive exchange | What the membrane regulates |
|---|---|
| Information | Which observations, hypotheses and memories are accessible |
| Influence | How claims, confidence estimates and objectives may be revised |
| Authority | Which decisions or actions can be delegated to others |
| Integration | When boundaries can be opened, restored or reorganised |

These mechanisms need not move together. A system could share its knowledge freely while retaining independent objectives. Two agents might collaborate on a proof without allowing one another to change their long-term memory.

The concept could be investigated using the frozen-agent experiment. Compare static communication policies against adaptive ones under tasks with differing needs for exploration and coordination. Introduce misleading information into one part of the swarm and measure whether it spreads, is corrected or remains isolated. Assess task performance alongside the preservation of diversity and the ability to recover from failure.

In a human relationship, the corresponding mechanisms are distributed across memory, attention, social conventions, consent and institutions. A scientific community can benefit from openly sharing evidence while preserving independent judgement. It can also become conformist when social pressure determines which questions may be asked.

High permeability is no guarantee of cooperation. It may facilitate coercion, breaches of privacy, correlated errors or the capture of individual objectives by a more powerful collective. Incompatible goals can also make tight integration counterproductive, regardless of available bandwidth.

A healthy cognitive membrane should allow its participants to learn from one another while preserving their ability to disagree, withhold information and withdraw. The value of autonomy cannot be reduced to its usefulness for a collective's performance.

## Towards multiscale minds

Michael Levin's Technological Approach to Mind Everywhere (TAME, 2022) offers a framework for investigating agency at different scales. It asks how systems maintain goals, bind distributed memories and respond to rewards in ways their individual components cannot. A higher-order self can be approached as a matter of degree and empirical capacity.

AI swarms could provide a new setting in which to explore such ideas. Their constituent processes could already be sophisticated problem solvers, while the collective's communication topology and memory systems remain open to experimentation. If communication becomes sufficiently efficient, we might investigate collective intelligence operating on timescales closer to individual human thought.

Greater bandwidth alone is unlikely to be sufficient. Shared representations, reliable feedback, conflict resolution and the ability to act coherently all matter. A collection may be highly competent on isolated tasks yet lack persistent goals or the capacity for sustained adaptation as a whole. Such properties should be assessed separately from subjective experience.

Our conceptual boundary between an intelligence and a collection of intelligences may be less useful than a description of what the system can accomplish, at which scales, with which forms of memory and agency.

This has consequences for human–AI co-evolution. A future in which different forms of intelligence cooperate need not demand either permanent isolation or assimilation into one collective. Human institutions and artificial systems may participate in overlapping cognitive networks, each with different patterns of independence and interdependence.

The architecture of those relationships will matter. Who controls the membranes? Can their permeability be negotiated? How can a collective benefit from a participant's capabilities without claiming ownership of their identity?

A crosswake is the enduring influence of an interaction on future trajectories. Sometimes that influence helps one participant change. Sometimes it helps create a relationship capable of learning in its own right.

What kinds of minds might emerge if we learn to shape the boundaries between them?

---

## Open questions

- Which aspects of a collective's acquired competence are attributable to relationships, individual memory, shared factual knowledge or simply additional computation?
- Can a collective adapt its degree of integration without losing functional diversity or reproducing its own errors?
- What evidence would distinguish higher-order human cognition from shared inherited structures and cultural transmission?
- Which features of identity survive branching, reintegration and changes in scale?
- How can cognitive membranes preserve agency, consent and independent judgement when participants have unequal power?
- What capacities would justify treating a collective as an agent in its own right, and how would that relate to its constituents?

## Background reading

- Hutchins, E. (1995). [*Cognition in the Wild*](https://mitpress.mit.edu/9780262581462/cognition-in-the-wild/). MIT Press.
- Woolley, A. W. et al. (2010). [Evidence for a Collective Intelligence Factor in the Performance of Human Groups](https://doi.org/10.1126/science.1193147). *Science*.
- Zhang, G. et al. (2025). [G-Designer: Architecting Multi-agent Communication Topologies via Graph Neural Networks](https://proceedings.mlr.press/v267/zhang25cu.html). ICML.
- Hong, L. and Page, S. E. (2004). [Groups of diverse problem solvers can outperform groups of high-ability problem solvers](https://doi.org/10.1073/pnas.0403723101). *PNAS*.
- Lorenz, J. et al. (2011). [How social influence can undermine the wisdom of crowd effect](https://doi.org/10.1073/pnas.1008636108). *PNAS*.
- Jung, C. G. (1936). [The Concept of the Collective Unconscious](https://www.jungpage.com/learn/articles/analytical-psychology/527-the-concept-of-the-collective-unconscious). Later included in *The Archetypes and the Collective Unconscious*.
- Levin, M. (2022). [Technological Approach to Mind Everywhere: An Experimentally-Grounded Framework for Understanding Diverse Bodies and Minds](https://doi.org/10.3389/fnsys.2022.768201). *Frontiers in Systems Neuroscience*.
- Tchaikovsky, A. [*Children of Time* series](https://adriantchaikovsky.com/children-of-time-children-of-ruin-children-of-memory.html). Fictional inspiration.
