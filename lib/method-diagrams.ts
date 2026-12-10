export type DiagramLocale = 'en' | 'zh';
type Bilingual = Record<DiagramLocale, string>;

export type MethodStep = {
  label: Bilingual;
  title: Bilingual;
  detail: Bilingual;
  evidence: Bilingual;
  section: string;
};

export type MethodDiagram = {
  slug: string;
  topic: Bilingual;
  title: Bilingual;
  description: Bilingual;
  steps: MethodStep[];
  feedback?: Bilingual;
  evidenceBranch?: true;
};

const bilingual = (en: string, zh: string): Bilingual => ({ en, zh });

export const methodDiagrams: MethodDiagram[] = [
  {
    slug: 'enterprise-rag-readiness',
    topic: bilingual('AI & evidence', 'AI 与证据'),
    title: bilingual('Who approves a work trip?', '出差前，该找谁批准？'),
    description: bilingual(
      'Follow a travel question from the handbook to a cited answer. Switch the evidence to see when a reviewer takes over.',
      '跟着一个差旅问题查手册。切换证据条件，看看什么情况下可以引用条文作答，什么时候需要人工复核。',
    ),
    evidenceBranch: true,
    steps: [
      {
        label: bilingual('Question', '明确问题'),
        title: bilingual(
          'Define the decision first.',
          '先明确答案要支持什么决策。',
        ),
        detail: bilingual(
          'An employee is about to book a trip. They need to know whose approval to request before booking.',
          '假设一位员工正准备订票，需要先确认该把出差申请交给谁。',
        ),
        evidence: bilingual(
          'The type of trip and the approval question.',
          '此次出差的类型，以及需要确认的审批事项。',
        ),
        section: 'i',
      },
      {
        label: bilingual('Sources', '整理知识源'),
        title: bilingual('Find the policy in force.', '找到现行差旅政策。'),
        detail: bilingual(
          'Find the policy owner and the revision that applies on the travel date. An old copy may name a different approver.',
          '确认谁负责维护政策，哪一版适用于出差日期。旧手册上写的审批人可能已经变了。',
        ),
        evidence: bilingual(
          'The policy owner, revision and effective date.',
          '政策负责人、版本和生效日期。',
        ),
        section: 'ii',
      },
      {
        label: bilingual('Retrieval', '按权限检索'),
        title: bilingual(
          'Retrieve within the user’s access.',
          '检索必须遵守用户权限。',
        ),
        detail: bilingual(
          'Search with the employee’s permissions. Keep the approval clause together with any exceptions the employee can read.',
          '以员工本人的权限检索。找到审批条款时，一并取回对该员工可见的例外条款。',
        ),
        evidence: bilingual(
          'A source link the employee can open.',
          '员工本人可以打开的原文链接。',
        ),
        section: 'ii',
      },
      {
        label: bilingual('Verification', '验证证据'),
        title: bilingual(
          'Does the clause cover this trip?',
          '这条规定适用于此次出差吗？',
        ),
        detail: bilingual(
          'Match the trip type to the clause. A general approval rule leaves the question open if an exception applies.',
          '把出差类型与条文逐项核对。如果此次出差属于例外情形，只查到通用规定就还不能作答。',
        ),
        evidence: bilingual(
          'A passage naming the approver for this case.',
          '说明这类出差由谁审批的具体条文。',
        ),
        section: 'iii',
      },
      {
        label: bilingual('Response', '引用作答'),
        title: bilingual(
          'Show where the approval rule comes from.',
          '给出审批角色和条文出处。',
        ),
        detail: bilingual(
          'Name the role specified in the current policy, link to the clause and tell the employee where to report an error.',
          '说明现行政策指定的审批角色，附上原文链接和纠错入口。',
        ),
        evidence: bilingual(
          'A cited answer and an owner for corrections.',
          '带引用的答案与负责纠错的人。',
        ),
        section: 'iii',
      },
    ],
  },
  {
    slug: 'multi-system-go-live',
    topic: bilingual('System readiness', '系统上线'),
    title: bilingual(
      'Readiness is a chain of agreements.',
      '上线准备，是一连串明确的约定。',
    ),
    description: bilingual(
      'Walk through the five review questions. This is a review sequence, not a live readiness score.',
      '依次查看五个评审问题。这是一套检查顺序，不是实时上线评分。',
    ),
    steps: [
      {
        label: bilingual('Ownership', '明确责任'),
        title: bilingual(
          'Someone must be able to make the call.',
          '必须有人能够作出决定。',
        ),
        detail: bilingual(
          'Assign one accountable owner to each critical decision and interface, with explicit authority to stop or proceed.',
          '为关键决策与接口明确唯一责任人，并授予停止或继续上线的决策权。',
        ),
        evidence: bilingual(
          'Named owners and decision authority.',
          '具名责任人与决策权限。',
        ),
        section: 'i',
      },
      {
        label: bilingual('Interfaces', '约定接口'),
        title: bilingual(
          'Make both sides of the handoff explicit.',
          '把交接双方的约定写清楚。',
        ),
        detail: bilingual(
          'Agree on data, timing, permissions, retries, and the response to late or incomplete inputs.',
          '约定数据、时序、权限、重试，以及输入延迟或不完整时的处理方式。',
        ),
        evidence: bilingual(
          'Interface contracts and acceptance conditions.',
          '接口契约与验收条件。',
        ),
        section: 'ii',
      },
      {
        label: bilingual('Failure tests', '测试异常'),
        title: bilingual(
          'Rehearse what happens when it breaks.',
          '演练出错之后会发生什么。',
        ),
        detail: bilingual(
          'Test failure across team boundaries. Confirm that an incident can be detected and escalated in time.',
          '跨团队测试失败场景，确认问题能被发现，并及时送到有权处理的人手中。',
        ),
        evidence: bilingual(
          'Failure tests and agreed stop thresholds.',
          '异常测试与停止阈值。',
        ),
        section: 'iii',
      },
      {
        label: bilingual('Operations', '演练运营'),
        title: bilingual(
          'Let the operating team run the rehearsal.',
          '让运营团队真正参与演练。',
        ),
        detail: bilingual(
          'Verify production roles, permissions, monitoring, support, and the procedures people will actually use.',
          '验证生产角色、权限、监控、支持，以及运营人员实际使用的流程。',
        ),
        evidence: bilingual(
          'An operational rehearsal with visible results.',
          '有结果记录的运营演练。',
        ),
        section: 'iv',
      },
      {
        label: bilingual('Recovery', '验证恢复'),
        title: bilingual(
          'Know how to return to a stable service.',
          '知道如何回到稳定状态。',
        ),
        detail: bilingual(
          'Name the recovery owner, rehearse rollback, and reconcile data afterwards. Completing the review still requires a human go/no-go decision.',
          '明确恢复责任人、演练回退，并在恢复后核对数据。完成检查后，仍需由有权人员决定是否上线。',
        ),
        evidence: bilingual(
          'A recovery runbook and reconciliation evidence.',
          '恢复手册与数据核对证据。',
        ),
        section: 'v',
      },
    ],
  },
  {
    slug: 'data-governance-operating-model',
    topic: bilingual('Data governance', '数据治理'),
    title: bilingual(
      'When is an order “complete”?',
      '订单“已完成”，是出库还是签收？',
    ),
    description: bilingual(
      'Suppose shipping and support use “complete” differently. Decide which orders belong in a post-delivery follow-up.',
      '假设仓库和客服对“已完成”的理解不同。哪些订单可以进入签收回访名单？',
    ),
    feedback: bilingual(
      'Keep the disputed order as a test for the next change',
      '把有争议的订单留作下次改规则时的测试样例',
    ),
    steps: [
      {
        label: bilingual('Owner', '明确责任'),
        title: bilingual(
          'Ask who can define the follow-up list.',
          '谁来定回访名单的规则？',
        ),
        detail: bilingual(
          'Shipping can confirm dispatch. Ask the support lead which event should trigger a customer follow-up.',
          '仓库能确认发货。请客服负责人说明，记录到哪个事件才适合回访客户。',
        ),
        evidence: bilingual(
          'The owner of the follow-up rule.',
          '有权确定回访条件的负责人。',
        ),
        section: 'i',
      },
      {
        label: bilingual('Standards', '设定标准'),
        title: bilingual(
          'Define “delivered” for this decision.',
          '约定什么才算签收。',
        ),
        detail: bilingual(
          'Require delivery confirmation before follow-up. Keep dispatch and delivery as separate events.',
          '把出库和签收分开记录，只有确认签收的订单才能进入回访名单。',
        ),
        evidence: bilingual(
          'The source event that qualifies an order for follow-up.',
          '能作为回访依据的签收记录。',
        ),
        section: 'ii',
      },
      {
        label: bilingual('Evidence', '收集证据'),
        title: bilingual('Test both sides of the rule.', '用两类订单试一下。'),
        detail: bilingual(
          'Try a dispatched order awaiting delivery and one with confirmed delivery. Only the second should appear on the list.',
          '试一笔已出库但尚未签收的订单，再试一笔已签收的订单。只有后者应进入名单。',
        ),
        evidence: bilingual(
          'The source records beside the resulting list.',
          '两笔订单的原始记录及对应的筛选结果。',
        ),
        section: 'ii',
      },
      {
        label: bilingual('Exceptions', '处理例外'),
        title: bilingual(
          'What if confirmation is missing?',
          '缺少签收记录怎么办？',
        ),
        detail: bilingual(
          'If the status says “complete” but confirmation is missing, hold the follow-up and ask the owner to trace the status.',
          '订单显示“已完成”却找不到签收记录时，暂缓回访，请负责人核查状态的来源。',
        ),
        evidence: bilingual(
          'The disputed order and who will check it.',
          '有疑问的订单与负责核查的人。',
        ),
        section: 'iii',
      },
      {
        label: bilingual('Improvement', '持续改进'),
        title: bilingual(
          'Recheck the order after the fix.',
          '改完规则，再查这笔订单。',
        ),
        detail: bilingual(
          'If dispatch was mapped to delivery, correct the mapping. Rerun the disputed order and a confirmed delivery.',
          '如果出库被错当成签收，修正字段映射，再用争议订单和已签收订单各验证一次。',
        ),
        evidence: bilingual(
          'The revised mapping and both test results.',
          '修订后的映射规则与两笔订单的验证结果。',
        ),
        section: 'iii',
      },
    ],
  },
  {
    slug: 'cross-team-delivery',
    topic: bilingual('Cross-team delivery', '跨团队交付'),
    title: bilingual(
      'A handoff is a promise with an owner.',
      '每次交接，都是一项有人负责的承诺。',
    ),
    description: bilingual(
      'Follow a dependency from a shared update to an accepted outcome, including the path for unresolved decisions.',
      '跟随一项依赖，从共享状态走到结果验收，并明确无法解决时的升级路径。',
    ),
    feedback: bilingual(
      'Update the next commitment with what changed',
      '将变化反馈到下一次承诺',
    ),
    steps: [
      {
        label: bilingual('Shared status', '共享状态'),
        title: bilingual(
          'Read the status before the meeting.',
          '把状态放在会议之前。',
        ),
        detail: bilingual(
          'Publish concise progress asynchronously so shared time can focus on decisions and exceptions.',
          '异步发布简洁进展，让共同时间聚焦决策与例外。',
        ),
        evidence: bilingual(
          'A current update with open decisions.',
          '包含待决事项的最新进展。',
        ),
        section: 'i',
      },
      {
        label: bilingual('Dependency', '明确依赖'),
        title: bilingual(
          'Define the receiving side.',
          '明确谁接收，以及如何验收。',
        ),
        detail: bilingual(
          'Name the receiver, outcome, timing, and acceptance condition. Both teams should agree on the same promise.',
          '写清接收方、结果、时间和验收条件，让双方对同一项承诺达成一致。',
        ),
        evidence: bilingual(
          'A shared dependency agreement.',
          '双方认可的依赖约定。',
        ),
        section: 'ii',
      },
      {
        label: bilingual('Decision', '作出决策'),
        title: bilingual(
          'Bring options that can be decided.',
          '带来可以决策的选项。',
        ),
        detail: bilingual(
          'Present the trade-offs, consequence, and accountable owner instead of leaving an open-ended discussion.',
          '呈现取舍、影响和责任人，避免让讨论停留在没有结论的问题上。',
        ),
        evidence: bilingual(
          'A decision record and its owner.',
          '决策记录与责任人。',
        ),
        section: 'i',
      },
      {
        label: bilingual('Escalation', '按需升级'),
        title: bilingual(
          'Escalate at the agreed boundary.',
          '在约定的边界上升级。',
        ),
        detail: bilingual(
          'If a decision exceeds team authority or its resolution window, move it to the appropriate program or leadership owner.',
          '当决策超出团队权限或解决时限，将问题升级给具备相应权限的项目或管理层责任人。',
        ),
        evidence: bilingual(
          'A time limit and an escalation owner.',
          '解决时限与升级责任人。',
        ),
        section: 'iii',
      },
      {
        label: bilingual('Acceptance', '确认交付'),
        title: bilingual(
          'Close the handoff with the receiver.',
          '由接收方确认交接完成。',
        ),
        detail: bilingual(
          'Check the agreed outcome and expose changes early. Use what changed to update the next dependency.',
          '核对约定结果，尽早公开变化，并更新后续依赖。',
        ),
        evidence: bilingual(
          'Receiver acceptance against the agreement.',
          '接收方依据约定完成的验收。',
        ),
        section: 'ii',
      },
    ],
  },
  {
    slug: 'dashboards-to-decisions',
    topic: bilingual('Decision support', '决策支持'),
    title: bilingual(
      'A signal needs somewhere to go.',
      '让信号有明确的行动去向。',
    ),
    description: bilingual(
      'Trace the path from a signal to a response and back to learning. No sample performance data is used.',
      '观察信号如何触发判断、行动与改进。图中不使用模拟业绩数据。',
    ),
    feedback: bilingual(
      'Use the outcome to refine the next signal',
      '用实际结果修正下一次信号',
    ),
    steps: [
      {
        label: bilingual('Decision', '明确决策'),
        title: bilingual(
          'Name the decision before the metric.',
          '先明确决策，再选指标。',
        ),
        detail: bilingual(
          'Identify who needs to decide, how often, and what uncertainty better evidence would reduce.',
          '明确谁需要判断、多久判断一次，以及更好的证据需要降低什么不确定性。',
        ),
        evidence: bilingual(
          'A decision owner and review rhythm.',
          '决策责任人与复核节奏。',
        ),
        section: 'i',
      },
      {
        label: bilingual('Signal', '识别信号'),
        title: bilingual(
          'Attach meaning to the threshold.',
          '让阈值具有业务含义。',
        ),
        detail: bilingual(
          'Define what a signal means for the decision and when it warrants attention.',
          '定义信号对决策意味着什么，以及何时需要关注。',
        ),
        evidence: bilingual(
          'A threshold with an agreed interpretation.',
          '具有约定解释的阈值。',
        ),
        section: 'ii',
      },
      {
        label: bilingual('Human review', '人工判断'),
        title: bilingual(
          'Route the signal to a responsible person.',
          '把信号交给有责任的人。',
        ),
        detail: bilingual(
          'Give the owner a response window and known options. Escalate if the evidence remains ambiguous.',
          '为责任人明确响应时间和已知选项；证据仍然模糊时，按约定升级。',
        ),
        evidence: bilingual(
          'A reviewer, response time, and escalation path.',
          '复核人、响应时间与升级路径。',
        ),
        section: 'ii',
      },
      {
        label: bilingual('Action', '执行响应'),
        title: bilingual(
          'Record the response, not just the alert.',
          '记录响应动作。',
        ),
        detail: bilingual(
          'Capture what was decided and why, so the response can be connected to what happens next.',
          '记录作出的选择及其理由，让响应能够与后续结果对应起来。',
        ),
        evidence: bilingual(
          'An action record with a rationale.',
          '包含理由的行动记录。',
        ),
        section: 'iii',
      },
      {
        label: bilingual('Learning', '核对结果'),
        title: bilingual(
          'Compare the expectation with the outcome.',
          '比较预期与实际结果。',
        ),
        detail: bilingual(
          'Use the result to improve the signal and threshold. A loop ends only when the next decision can benefit.',
          '用结果改进信号和阈值，让下一次判断能够受益。',
        ),
        evidence: bilingual(
          'An outcome review and a revised signal.',
          '结果复核与经过调整的信号。',
        ),
        section: 'iii',
      },
    ],
  },
  {
    slug: 'vendor-system-ownership',
    topic: bilingual('System ownership', '系统主导权'),
    title: bilingual(
      'Delivery can be shared. Ownership stays clear.',
      '交付可以协作，责任始终明确。',
    ),
    description: bilingual(
      'Follow a vendor engagement through the evidence an internal team needs to decide, accept, and operate.',
      '跟随一次供应商协作，检查内部团队作出决策、完成验收和运营系统所需的证据。',
    ),
    steps: [
      {
        label: bilingual('Authority', '保留决策权'),
        title: bilingual(
          'Keep architectural decisions accountable.',
          '保留架构决策的内部责任。',
        ),
        detail: bilingual(
          'Internal owners must understand trade-offs and retain authority over consequential architecture decisions.',
          '内部责任人需要理解取舍，并保留重要架构决策的主导权。',
        ),
        evidence: bilingual(
          'Internal architecture and exception owners.',
          '内部架构与例外决策责任人。',
        ),
        section: 'i',
      },
      {
        label: bilingual('Criteria', '约定验收'),
        title: bilingual(
          'Agree on acceptance before delivery.',
          '交付前约定验收证据。',
        ),
        detail: bilingual(
          'Define outcome-based acceptance criteria and maintain independent access to the evidence.',
          '定义基于结果的验收条件，并保留独立访问交付证据的能力。',
        ),
        evidence: bilingual(
          'Acceptance criteria and evidence access.',
          '验收条件与证据访问权。',
        ),
        section: 'ii',
      },
      {
        label: bilingual('Verification', '完成验证'),
        title: bilingual(
          'Verify the system’s ability to operate.',
          '验证系统的运营能力。',
        ),
        detail: bilingual(
          'Review tests, documentation, security, and recovery. A progress report alone cannot establish acceptance.',
          '核验测试、文档、安全与恢复能力，进度报告本身无法证明具备验收条件。',
        ),
        evidence: bilingual(
          'Operational and recovery validation.',
          '运营与恢复验证结果。',
        ),
        section: 'ii',
      },
      {
        label: bilingual('Knowledge', '转移知识'),
        title: bilingual(
          'Transfer knowledge throughout the work.',
          '让知识转移贯穿交付。',
        ),
        detail: bilingual(
          'Pair on critical decisions, share working artifacts, and let the internal team practise in the environment.',
          '共同参与关键决策，共享工作资料，并让内部团队在实际环境中练习。',
        ),
        evidence: bilingual(
          'Shared artifacts and internal operating practice.',
          '共享资料与内部运营实践。',
        ),
        section: 'iii',
      },
      {
        label: bilingual('Continuity', '保持连续性'),
        title: bilingual(
          'Be able to operate without the partner.',
          '让团队能够独立运营。',
        ),
        detail: bilingual(
          'Keep a credible transition path so internal teams can explain, verify, recover, and change the system.',
          '保留可信的过渡路径，使内部团队能够解释、验证、恢复和改变系统。',
        ),
        evidence: bilingual(
          'A transition plan and retained system access.',
          '过渡计划与保留的系统访问能力。',
        ),
        section: 'iii',
      },
    ],
  },
];

export function getMethodDiagram(slug: string) {
  return methodDiagrams.find((diagram) => diagram.slug === slug);
}

export const ragReviewStep: MethodStep = {
  label: bilingual('Human review', '人工复核'),
  title: bilingual(
    'Send the open question to the policy owner.',
    '请政策负责人核实审批角色。',
  ),
  detail: bilingual(
    'If two policies name different approvers and neither has an effective date, leave the approver open. Send both clauses to the policy owner.',
    '假设两版政策写了不同的审批人，又都没标生效日期。先告诉员工审批人待确认，再把两处条文交给政策负责人核实。',
  ),
  evidence: bilingual(
    'Both versions and the contact who can resolve the conflict.',
    '两版条文，以及能确认有效版本的联系人。',
  ),
  section: 'iii',
};
