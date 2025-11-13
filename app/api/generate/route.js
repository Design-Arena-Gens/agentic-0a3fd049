import { NextResponse } from 'next/server';

const playbooks = {
  generic: {
    frames: [
      ['Timebox', (t) => `Set a 10-minute timer and do only ${t}. Stop when it rings.`],
      ['Checklist', (t) => `Write a 3-item checklist for ${t}. Do item #1 now.`],
      ['Constraint', (t) => `Limit ${t} to one screen, one tool, one decision.`],
      ['Default', (t) => `Create a default: If unsure about ${t}, do the simplest next action.`],
      ['Template', (t) => `Use a one-sentence template for ${t}: Situation ? Action ? Result.`],
      ['Pair rule', (t) => `Before starting ${t}, define success in 12 words or less.`],
      ['Rubber duck', (t) => `Explain ${t} out loud to an inanimate object in 60 seconds.`],
      ['One metric', (t) => `Choose one metric for ${t}. Track it daily for a week.`],
      ['Subtraction', (t) => `Remove one step from your ${t} process. See if it still works.`],
      ['Micro-habit', (t) => `Attach a 1-minute ${t} habit to an existing routine (after coffee).`],
      ['Batching', (t) => `Batch ${t} tasks into a single 20-minute window each day.`],
      ['Defaults', (t) => `Pre-decide: When X happens in ${t}, I will do Y.`],
      ['Single-task', (t) => `Pick one ${t} task. Close all else. Finish it before switching.`],
      ['Prototype', (t) => `Make a 5-minute low-fidelity prototype of ${t}. Get feedback.`],
      ['Heuristic', (t) => `Apply the 80/20 rule: Identify the 20% of ${t} that matters.`],
    ],
  },
};

function titleCase(s) {
  return s.replace(/\s+/g, ' ').trim().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
}

function choose(arr, count) {
  const copy = [...arr];
  const out = [];
  while (copy.length && out.length < count) {
    const idx = Math.floor(Math.random() * copy.length);
    out.push(copy[idx]);
    copy.splice(idx, 1);
  }
  return out;
}

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const rawTopic = searchParams.get('topic') || 'your topic';
  const t = rawTopic.toLowerCase();

  const frames = playbooks.generic.frames;
  const picked = choose(frames, 12);
  const techniques = picked.map(([name, fn]) => fn(t));

  return NextResponse.json({
    topic: titleCase(rawTopic),
    count: techniques.length,
    techniques,
  });
}
