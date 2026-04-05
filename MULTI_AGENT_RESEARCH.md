# Multi-Agent Architecture Research: open-multi-agent
## Applying Multi-Agent Patterns to Social Skills Training Apps

> Research source: [JackChen-me/open-multi-agent](https://github.com/JackChen-me/open-multi-agent)
> 3.5k stars | MIT License | TypeScript | 27 source files, 3 runtime deps

---

## Part 1: Key Architecture Patterns Worth Adopting

### 1. The Coordinator Pattern (Most Relevant)
When `runTeam()` is called, a **coordinator agent** automatically:
- Decomposes a high-level goal into a task DAG (directed acyclic graph)
- Resolves dependencies topologically
- Assigns tasks to specialist agents
- Synthesizes final output from all agent results

**Why this matters for your apps:** A user says "Help me prepare for a salary negotiation with my manager." The coordinator decomposes this into: (1) analyze the user's situation, (2) research market rates, (3) roleplay the manager's perspective, (4) generate a strategy, (5) synthesize into a prep guide. Each handled by a specialist agent.

### 2. Three Execution Modes
| Mode | Method | Use Case |
|------|--------|----------|
| Single Agent | `runAgent()` | Quick one-off coaching response |
| Auto-Orchestrated Team | `runTeam()` | Complex multi-perspective analysis |
| Explicit Pipeline | `runTasks()` | Predefined training sequences |

### 3. Fan-Out / Aggregate Pattern
Multiple agents analyze the **same input from different perspectives** in parallel, then a synthesizer agent merges their outputs. The example uses optimist/skeptic/pragmatist analysts.

**Direct application:** For any social scenario, fan out to:
- An empathy agent (emotional read)
- A strategy agent (tactical options)
- A cultural context agent (norms and expectations)
- Then aggregate into holistic advice

### 4. MessageBus for Agent-to-Agent Communication
- Point-to-point messaging between agents
- Broadcast to all agents
- Full message history with replay capability
- Unread tracking per agent
- Subscribe/unsubscribe pattern

**Application:** Agents playing different roles in a conversation simulation can exchange messages naturally, creating realistic multi-party dialogue.

### 5. SharedMemory (Namespaced Key-Value Store)
Agents share state via namespaced memory that gets injected into prompts as markdown. This means Agent B can see what Agent A discovered without direct messaging.

**Application:** A "user profile" memory namespace persists across sessions - the negotiation coach remembers your communication style, past scenarios, and growth areas.

### 6. Structured Output with Zod Validation
- Define output schemas with Zod
- Auto-retry on validation failure (1 retry with error feedback)
- JSON extraction with multiple fallback strategies (direct parse -> fenced blocks -> delimiter matching)

**Application:** Every agent response gets validated - sentiment scores are actually 0-1, feedback categories match your taxonomy, progress metrics conform to your data model.

### 7. Scheduling Strategies
| Strategy | How It Works | App Use Case |
|----------|-------------|-------------|
| Round-Robin | Even distribution | Balance load across coaching agents |
| Least-Busy | Fewest active tasks | Real-time session management |
| Capability-Match | Keyword scoring against agent metadata | Route "negotiation" to negotiation specialist |
| Dependency-First | Critical path prioritization | Ensure foundational analysis completes before roleplay |

### 8. Observability via onTrace Callback
Every LLM call, tool execution, task lifecycle, and agent run emits structured trace events with:
- Timing data (duration)
- Token usage
- Agent identity
- Correlation IDs (runId)

**Application:** Track which coaching agents are most effective, measure response times, monitor cost per session, build analytics dashboards.

### 9. AgentPool with Semaphore-Based Concurrency
- Default 5 concurrent agent runs
- Default 4 concurrent tool calls per agent
- Independent semaphores prevent resource exhaustion

**Application:** Control how many simultaneous roleplay characters can be active, prevent API cost spikes.

### 10. Task Retry with Exponential Backoff
- Configurable retry count
- Exponential delay with 30s cap
- Token accumulation across retries for accurate billing
- Failed tasks cascade to block dependents but don't halt other branches

---

## Part 2: Architectural Decisions to Learn From

The repo explicitly documents 5 things they **chose NOT to build** (DECISIONS.md):

1. **No Agent Handoffs** - Tasks are atomic: one agent, one task, one result. Cleaner boundaries.
2. **No State Persistence** - Workflows complete in seconds-to-minutes. No database needed.
3. **No A2A Protocol** - Single-process, not distributed. Simplicity over interoperability.
4. **No MCP Integration** - `defineTool()` in ~10 lines covers the need.
5. **No Dashboard** - Expose data via callbacks, let users build their own UI.

**Takeaway:** Start minimal. Your web apps don't need enterprise orchestration infrastructure. The callback + structured output pattern gives you everything you need to build rich UIs on top.

---

## Part 3: Application Ideas by Domain and Vertical

### Domain: Negotiations

**App: "NegotiateIQ" - Real Estate Agent Edition**
- **Coordinator** decomposes: "Prepare me for a buyer counter-offer on 123 Main St"
- **Market Analyst Agent** - pulls comps, market trends, days-on-market
- **Buyer Psychology Agent** - models the buyer's likely motivations and pressure points
- **Listing Agent Strategist** - develops counter-offer strategy with walk-away points
- **Roleplay Agent** - simulates the buyer's agent pushing back
- **Synthesizer** - produces a prep document with talking points, concession ladder, and BATNA

**Fan-Out Pattern Applied:** Three agents simultaneously analyze the same offer from buyer motivation / market data / seller goals perspectives, then merge into unified strategy.

**App: "DealFlow Coach" - Sales Professional Edition**
- **Discovery Agent** - helps user prepare probing questions for prospect meetings
- **Objection Handler Agent** - generates responses to common objections with the user's product specifics
- **Pricing Strategy Agent** - models discount scenarios and their impact
- **Close Strategist Agent** - recommends closing techniques based on deal stage
- **Pipeline:** Discovery -> Objection Prep -> Pricing Model -> Close Strategy (dependency chain)

**App: "Mediation Prep" - Legal / HR Edition**
- **Party A Perspective Agent** - models one side's interests and positions
- **Party B Perspective Agent** - models the other side
- **Neutral Mediator Agent** - identifies zones of possible agreement (ZOPA)
- **BATNA Analyst Agent** - evaluates each party's alternatives
- **Agreement Drafter Agent** - produces template resolution language
- **MessageBus** enables the perspective agents to "negotiate" with each other in simulation

---

### Domain: Difficult Conversations

**App: "ClearTalk" - Manager Edition**
- **Situation Analyzer Agent** - breaks down the difficult conversation context
- **Emotional Intelligence Agent** - predicts emotional reactions and suggests empathetic framing
- **Script Builder Agent** - creates an opening statement, key talking points, and transition phrases
- **Objection Simulator Agent** - generates likely pushback and defensive responses
- **Practice Partner Agent** - interactive roleplay with real-time feedback
- **Structured Output:** Zod schema validates feedback as `{ clarity: 0-1, empathy: 0-1, directness: 0-1, actionability: 0-1, suggestions: string[] }`

**App: "Courageous Conversations" - Healthcare Edition**
- **Patient Context Agent** - models health literacy, emotional state, cultural background
- **Clinical Communicator Agent** - ensures medical accuracy while maintaining accessibility
- **Empathy Coach Agent** - scores and improves bedside manner
- **Family Dynamics Agent** - prepares for conversations involving multiple family members
- **Pipeline:** Context Assessment -> Communication Strategy -> Practice Simulation -> Debrief

**App: "Feedback Lab" - Corporate Edition**
- **360-Review Analyzer Agent** - ingests feedback themes and identifies patterns
- **Delivery Coach Agent** - helps frame constructive criticism using SBI (Situation-Behavior-Impact)
- **Recipient Modeling Agent** - predicts how the specific person may react based on described personality
- **Follow-Up Planner Agent** - creates accountability checkpoints

---

### Domain: Charisma & Influence

**App: "Presence Coach" - Executive / Public Speaking Edition**
- **Content Strategist Agent** - structures the message for maximum impact
- **Storytelling Agent** - transforms dry points into compelling narratives
- **Audience Analyzer Agent** - models the specific audience's values, concerns, and attention patterns
- **Delivery Coach Agent** - provides vocal variety, pacing, and body language cues
- **Q&A Prep Agent** - generates tough questions and sharp answers
- **Fan-Out:** All 4 specialist agents analyze the same speech draft simultaneously, synthesizer merges into comprehensive coaching report

**App: "Network Navigator" - Entrepreneur / Fundraising Edition**
- **Relationship Mapper Agent** - helps identify and prioritize connections
- **Conversation Starter Agent** - generates contextual openers based on the person's background
- **Value Proposition Agent** - tailors the user's pitch to each specific contact
- **Follow-Up Crafter Agent** - writes personalized follow-up messages
- **SharedMemory:** Persists the user's network map, past interactions, and relationship health scores

**App: "Social Fluency" - Neurodivergent Support Edition**
- **Social Cue Decoder Agent** - explains subtext and implied meaning in conversations
- **Script Generator Agent** - provides templates for common social situations
- **Energy Manager Agent** - tracks social battery and suggests rest/recovery
- **Safe Practice Agent** - low-stakes roleplay with explicit feedback on social norms
- **Structured Output:** Every interaction scored with `{ socialAccuracy: 0-1, naturalness: 0-1, energyCost: "low"|"medium"|"high", improvementTip: string }`

---

### Domain: Cross-Cutting Patterns for All Apps

**1. The "Perspective Panel" Pattern (Fan-Out/Aggregate)**
For ANY social challenge, spawn 3-5 agents with different viewpoints:
```
perspectives = ["empathetic_ally", "devils_advocate", "cultural_observer", "strategic_advisor", "emotional_coach"]
// Fan out the same scenario to all, aggregate into balanced advice
```

**2. The "Roleplay Engine" Pattern (MessageBus)**
Two agents simulate a conversation via the MessageBus:
- Agent A plays the user's counterpart (boss, client, spouse)
- Agent B coaches the user in real-time, whispering suggestions
- SharedMemory stores the conversation transcript for post-session debrief

**3. The "Progressive Difficulty" Pattern (Task Pipeline)**
```
Task 1: Analyze baseline skill level (dependency: none)
Task 2: Generate Level 1 scenario (dependency: Task 1)
Task 3: Evaluate user response (dependency: Task 2)
Task 4: Adapt difficulty up/down (dependency: Task 3)
Task 5: Generate Level 2 scenario (dependency: Task 4)
```

**4. The "Debrief Team" Pattern (runTeam)**
After any practice session:
- **Performance Scorer Agent** - quantitative metrics
- **Qualitative Feedback Agent** - nuanced observations
- **Growth Tracker Agent** - compares to past sessions via SharedMemory
- **Next Steps Agent** - recommends specific practice areas
- Coordinator synthesizes into a single coaching report

**5. The "Cultural Adapter" Pattern (Capability-Match Scheduling)**
Route scenarios to culturally-specialized agents:
- US corporate culture agent
- East Asian business culture agent
- Latin American relationship-first culture agent
- The scheduler's keyword-matching strategy auto-routes based on user context

---

## Part 4: Implementation Recommendations

### Start Simple
1. Begin with `runAgent()` for single-purpose coaching bots
2. Add `runTeam()` when you need multi-perspective analysis
3. Use `runTasks()` for structured training curricula with dependencies

### Key Technical Patterns to Adopt
- **Zod schemas for all agent outputs** - ensures your UI always gets valid data
- **onTrace callbacks** - pipe to your analytics from day one
- **SharedMemory** - persist user profiles, progress, and preferences across sessions
- **Capability-Match scheduling** - automatically route to the right specialist agent

### What NOT to Build Yet
Following the repo's philosophy of deliberate simplicity:
- Don't build agent handoffs - use task pipelines instead
- Don't build persistent checkpointing - sessions are short
- Don't build a dashboard - use trace callbacks and build UI in your app framework
- Don't build agent-to-agent protocols - single-process is fine at your scale

### Cost Control
- Use the AgentPool semaphore pattern (default 5 concurrent) to cap API spend
- Track tokens via trace callbacks for per-session cost visibility
- Use `maxTurns` to prevent runaway agent loops
- Fan-out is powerful but multiplies cost - use it for high-value moments, not every interaction
