export type NoteSection = {
  number: string;
  title: string;
  copy: string;
  points: string[];
};

export type FieldNote = {
  slug: string;
  number: string;
  area: string;
  title: string;
  summary: string;
  status: 'Featured' | 'Framework' | 'Essay' | 'Note';
  readingTime: string;
  updated: string;
  thesis: string;
  sections: NoteSection[];
  takeaway: string;
};

export const notes: FieldNote[] = [
  {
    slug: 'multi-system-go-live',
    number: '01',
    area: 'SYSTEM INTEGRATION',
    title: 'Five checks before a multi-system go-live',
    summary:
      'Follow one order from submission to recovery and find out who can stop the launch if the two systems disagree.',
    status: 'Featured',
    readingTime: '3 min',
    updated: 'December 2026',
    thesis:
      'The order screen shows a timeout, but the warehouse may already have received the order. A second click could mean a second shipment. Use that possibility to test five decisions before go-live.',
    sections: [
      {
        number: 'I',
        title: 'Who can pause the launch?',
        copy: 'Ask who can pause new orders while someone checks the warehouse. Tracking down that person during the rehearsal tells you whether the decision can be made during a real shift.',
        points: [
          'Name the person who decides whether orders can resume.',
          'Give the shift lead a way to reach them after hours.',
          'Identify who covers the decision when they are away.',
        ],
      },
      {
        number: 'II',
        title: 'Agree on what a retry means',
        copy: 'Walk one order across the interface with both teams. If the acknowledgement arrives late, the sender and receiver need a shared way to recognise a repeat.',
        points: [
          'Carry the same order reference through a retry.',
          'Agree which acknowledgement means the order was accepted.',
          'Show where support can look up the result on both sides.',
        ],
      },
      {
        number: 'III',
        title: 'Test a missing acknowledgement',
        copy: 'In a test environment, let the warehouse accept an order and delay its reply. Submit the order again. Check how many shipments were created and what the order screen now tells the user.',
        points: [
          'Trace both attempts using the same reference.',
          'Have the operator find the discrepancy from the usual alert.',
          'Agree which result would stop the launch.',
        ],
      },
      {
        number: 'IV',
        title: 'Hand the rehearsal to the shift team',
        copy: 'Ask the incoming shift to take over the unresolved order using its normal accounts. Watch for the first step that needs a developer’s help.',
        points: [
          'Have the operator open the alert and trace the order.',
          'Check that the next shift can find the handover note.',
          'Record any missing permission and test again after it is granted.',
        ],
      },
      {
        number: 'V',
        title: 'Account for work already sent',
        copy: 'Switching the application back leaves the warehouse’s accepted orders in place. Before restarting, reconcile what each side recorded so that a replay cannot quietly create another shipment.',
        points: [
          'Pause new submissions during reconciliation.',
          'Separate accepted, missing and uncertain orders.',
          'Assign someone to resolve each uncertain order before replay.',
        ],
      },
    ],
    takeaway:
      'At the next launch review, pick one test order and delay its acknowledgement. Ask the shift lead to show whether it shipped and who can authorise a retry. Keep the launch decision open if either answer is missing.',
  },
  {
    slug: 'cross-team-delivery',
    number: '02',
    area: 'PROGRAM DELIVERY',
    title: 'When is a cross-team handoff actually done?',
    summary:
      'Turn an interface dependency into an agreement the receiving team can test before its delivery date.',
    status: 'Note',
    readingTime: '2 min',
    updated: 'December 2026',
    thesis:
      'Suppose one team marks an interface ready when the specification is signed. The next team needs a working sample before it can begin testing. Both can report green and still miss the handoff.',
    sections: [
      {
        number: 'I',
        title: 'Use meeting time for a choice',
        copy: 'Send the status update in advance. If the sample is late, bring the choice to the meeting. Can the receiving team start with a smaller sample, or does the test date need to move?',
        points: [
          'Show which test is waiting and when it is scheduled.',
          'Ask the receiver what a smaller sample would prove.',
          'Record who can choose between the options.',
        ],
      },
      {
        number: 'II',
        title: 'Let the receiver define acceptance',
        copy: 'Agree on an example the receiving team can use with its own tools. A useful promise might be a sample order that it can load in the test environment, including one rejected record it can explain.',
        points: [
          'Name the person who supplies the sample and the one who tests it.',
          'Agree on a delivery time that still leaves room for a correction.',
          'Close the handoff when the receiver shows the agreed test result.',
        ],
      },
      {
        number: 'III',
        title: 'Escalate while there is still a choice',
        copy: 'Work back from the receiver’s test window. The last useful time for a decision may come well before the due date. If the teams cannot agree by then, send the options to whoever can change the schedule or scope.',
        points: [
          'Agree when the teams will stop waiting for a local fix.',
          'Show the effect of each option on the next commitment.',
          'Tell the receiver which option was chosen and update the date.',
        ],
      },
    ],
    takeaway:
      'Open one item marked “waiting on another team”. Ask the receiver to finish this sentence in writing. “I can start when I can use ___ to ___.” Put that answer and the last useful decision time next to the due date.',
  },
  {
    slug: 'enterprise-rag-readiness',
    number: '03',
    area: 'AI ADOPTION',
    title: 'When can an employee act on a RAG answer?',
    summary:
      'Test a retrieval-augmented generation (RAG) pilot with one policy question, one current source and one reason to send it to a person.',
    status: 'Note',
    readingTime: '3 min',
    updated: 'December 2026',
    thesis:
      'Suppose an employee asks who must approve a trip before booking. A retrieval-augmented generation system looks up relevant text and uses it to draft a reply. The useful test is whether that employee could safely act on the passage it cites.',
    sections: [
      {
        number: 'I',
        title: 'Choose one decision',
        copy: 'Limit the pilot to finding the approver named in the travel policy. Make it clear where the employee can request approval. The assistant has no authority to grant an exception.',
        points: [
          'Name the intended reader and the action the answer supports.',
          'List the details that could change the answer, such as the trip date.',
          'Route requests for exceptions to the policy owner.',
        ],
      },
      {
        number: 'II',
        title: 'Follow the policy back to its owner',
        copy: 'A search can surface an old handbook and its replacement together. Check the effective dates for the trip in question, then test the lookup using an ordinary employee account.',
        points: [
          'Record who maintains each policy and when it takes effect.',
          'Confirm the employee can open the exact passage cited.',
          'Keep material the employee cannot access out of the answer.',
        ],
      },
      {
        number: 'III',
        title: 'Score the answer and the decision to stop',
        copy: 'Try the question with a current policy, with overlapping versions that name different approvers, and with no applicable policy. Write down the expected response before running each test.',
        points: [
          'For the clear case, verify that the cited passage names the approver.',
          'For unresolved cases, check that the reply explains what is missing and where to ask.',
          'Send disputed answers to the policy owner, then rerun the cases after a correction.',
        ],
      },
    ],
    takeaway:
      'Build a small test sheet with a question, an employee role, an expected answer and a source passage in each row. Include one row where referring the question to a person is the correct outcome.',
  },
  {
    slug: 'data-governance-operating-model',
    number: '04',
    area: 'DATA GOVERNANCE',
    title: 'What does a completed order mean?',
    summary:
      'Settle one disputed field definition and turn it into a check that protects the people who use it.',
    status: 'Framework',
    readingTime: '2 min',
    updated: 'December 2026',
    thesis:
      'A warehouse may call an order complete when it ships. A support team may use the same word when the customer receives it. If a report triggers a follow-up email, that difference can reach the customer.',
    sections: [
      {
        number: 'I',
        title: 'Find the owner of the decision',
        copy: 'Ask the team sending the follow-up what it needs to know. If it wants feedback after delivery, it needs confirmation that the order arrived. The warehouse can keep its dispatch status for its own work.',
        points: [
          'Name the team deciding when the follow-up is appropriate.',
          'Find who owns the dispatch and delivery records.',
          'Write down the event each timestamp actually records.',
        ],
      },
      {
        number: 'II',
        title: 'Write a check for one consequence',
        copy: 'Take a sample order marked complete with no delivery confirmation. The follow-up list should hold that order. Test the rule on an order with confirmed delivery as well.',
        points: [
          'Keep dispatch time and confirmed delivery time distinct.',
          'Record what a missing confirmation means for the mailing list.',
          'Save sample inputs and the expected include-or-hold result.',
        ],
      },
      {
        number: 'III',
        title: 'Learn from the held orders',
        copy: 'If orders keep getting held because one carrier uses a different delivery code, ask the field owner to check the mapping. Rerun the saved examples before releasing the held records.',
        points: [
          'Keep the source value alongside the reason for the hold.',
          'Give the recurring exception an owner and a review date.',
          'Tell the teams using the field what changed and which records were rechecked.',
        ],
      },
    ],
    takeaway:
      'Choose one field that two teams interpret differently. Ask each team for a row it would count. Use the first disagreement to write a definition and a test case for the decision that depends on it.',
  },
  {
    slug: 'dashboards-to-decisions',
    number: '05',
    area: 'DECISION SUPPORT',
    title: 'What should happen when a dashboard turns red?',
    summary:
      'Use a support queue to connect an alert with a staffing decision and a way to check whether the response helped.',
    status: 'Essay',
    readingTime: '2 min',
    updated: 'December 2026',
    thesis:
      'At a shift change, a lead has to decide whether to move someone onto a support queue. Ten newly arrived tickets and ten tickets waiting since yesterday can look identical on a chart of queue size.',
    sections: [
      {
        number: 'I',
        title: 'Start with the next shift decision',
        copy: 'Ask what the shift lead can actually change. If the choice is whether to reassign an agent before the next handover, show the age of the oldest unanswered tickets alongside the queue count.',
        points: [
          'Name the person authorised to change the assignment.',
          'Match the update frequency to the handover.',
          'Show when the underlying queue data was last refreshed.',
        ],
      },
      {
        number: 'II',
        title: 'Give the alert an interpretation',
        copy: 'Tie the alert to the team’s response commitment. When a ticket approaches that limit, check whether it still needs a reply and whether missing data could explain the signal.',
        points: [
          'Show the tickets behind the alert.',
          'Give the shift lead time to check before the response is due.',
          'Agree when to reassign someone and when to ask for help.',
        ],
      },
      {
        number: 'III',
        title: 'Check what happened after the move',
        copy: 'At the next handover, check the tickets that prompted the staffing change. The queue total can fall while the same old tickets still wait.',
        points: [
          'Note which tickets were at risk when the lead acted.',
          'Check whether they received a reply in time.',
          'If they were waiting on another team, revisit the alert or the response.',
        ],
      },
    ],
    takeaway:
      'Pick one red tile on a dashboard. Ask the person on duty what they would do differently today and which record tomorrow would tell them whether it helped. Add the two answers beside the chart.',
  },
  {
    slug: 'vendor-system-ownership',
    number: '06',
    area: 'VENDOR MANAGEMENT',
    title: 'Can your team run the system after handover?',
    summary:
      'Use a recovery rehearsal to check decision rights, access and the work your team can carry out on its own.',
    status: 'Note',
    readingTime: '2 min',
    updated: 'December 2026',
    thesis:
      'Picture the first routine recovery after a vendor hands over a service. The internal operator has the manual, but the backup can only be opened from a vendor account. The gap is much cheaper to find at rehearsal.',
    sections: [
      {
        number: 'I',
        title: 'Make an internal owner answer for the design',
        copy: 'If a vendor proposes a managed backup, ask an internal owner to explain the trade-off. Who controls access, who may authorise a restore and what happens to the backups when the agreement ends?',
        points: [
          'Name the internal owner who can accept the design.',
          'Record the reason for the choice and how backups can be exported.',
          'Agree who may approve an exception and for how long.',
        ],
      },
      {
        number: 'II',
        title: 'Agree on an acceptance test you can repeat',
        copy: 'In a test environment, have your operator restore a sample using the agreed procedure and an organisation-controlled account. Decide in advance how the team will recognise a usable result.',
        points: [
          'Select a known sample and record what should be recovered.',
          'Check that the operator can read the restored sample.',
          'Keep the result and any open gaps where the internal team can retrieve them.',
        ],
      },
      {
        number: 'III',
        title: 'Repeat the handover with a different operator',
        copy: 'Ask a teammate who missed the demonstration to run the same recovery while the vendor observes. Every point at which the vendor must take the keyboard identifies access or knowledge that still needs to move.',
        points: [
          'Write down the exact point where the operator needed help.',
          'Update the instructions or permissions and repeat that step.',
          'Keep the current procedure and support contacts under internal control.',
        ],
      },
    ],
    takeaway:
      'Pick one item on the handover checklist and ask a teammate to demonstrate it with their own account. If the partner has to take over, turn the blocked step into a specific acceptance item and schedule a retest.',
  },
];

export function getNote(slug: string) {
  return notes.find((note) => note.slug === slug);
}

export function getNextNote(slug: string) {
  const index = notes.findIndex((note) => note.slug === slug);
  return notes[(index + 1) % notes.length];
}
