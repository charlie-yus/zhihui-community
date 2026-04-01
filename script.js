const STORAGE_KEY = "qingzhi-h5-prototype-v1";
const volunteerRoster = ["林川", "陈雅", "周晨", "顾念"];
const dispatchMap = {
  "数字助老": "数字帮扶小队",
  "青心护苗": "护苗辅导组",
  "健康守护": "健康守护组",
  "民生代办": "网格代办组",
  "网格隐患": "青智网格组"
};
const statusMeta = {
  "待派单": { tone: "warm", note: "等待社区确认与匹配" },
  "已派单": { tone: "sea", note: "已匹配专业志愿小组" },
  "服务中": { tone: "leaf", note: "志愿者正在推进服务" },
  "待评价": { tone: "rose", note: "服务已完成，等待居民评价" },
  "已闭环": { tone: "ink", note: "已完成评价并沉淀数据" }
};
const roleCopy = {
  resident: {
    label: "居民端",
    title: "把需求提上来，服务就流动起来",
    copy: "居民可以一键提交求助、查看服务进度、报名社区活动，适合数字助老、民生代办和青少年关怀等场景。"
  },
  volunteer: {
    label: "志愿者端",
    title: "让专业能力真正进入社区现场",
    copy: "志愿者按专业接单、推进服务、记录时长与成果，形成从接单到完成再到回访的完整闭环。"
  },
  community: {
    label: "社区端",
    title: "把派单、治理和数据复盘放进同一块屏幕",
    copy: "社区可以查看需求池、完成派单、追踪隐患和活动数据，用轻量 H5 先跑通协同治理流程。"
  }
};
const demoState = {
  role: "resident",
  activeTab: "home",
  activities: [
    {
      id: "ACT-01",
      title: "银龄手机门诊",
      date: "04 月 03 日 14:00",
      location: "放鹰台社区党群服务中心",
      type: "数字助老",
      participants: 26,
      joinedBy: ["resident"],
      intro: "现场解决微信挂号、医保缴费、出行码等手机使用问题。"
    },
    {
      id: "ACT-02",
      title: "青春议事会",
      date: "04 月 06 日 19:00",
      location: "社区共享会客厅",
      type: "社区治理",
      participants: 18,
      joinedBy: ["community"],
      intro: "围绕楼道堆物、停车秩序与邻里互助机制进行共创讨论。"
    },
    {
      id: "ACT-03",
      title: "青心护苗周末课堂",
      date: "04 月 07 日 09:30",
      location: "社区童伴之家",
      type: "青心护苗",
      participants: 32,
      joinedBy: ["volunteer"],
      intro: "学业辅导、兴趣启发与情绪支持三位一体开展。"
    }
  ],
  requests: [
    {
      id: "QZ-2401",
      type: "数字助老",
      title: "协助完成医保缴费",
      resident: "王阿姨",
      contact: "13800138000",
      preferredTime: "今天下午 3 点后",
      description: "需要志愿者上门协助在手机上完成医保缴费，并教会后续续费步骤。",
      status: "待派单",
      assignedTeam: "待匹配",
      volunteer: "",
      createdAt: "今天 09:20",
      hours: 1.5,
      feedback: "",
      rating: null
    },
    {
      id: "QZ-2402",
      type: "青心护苗",
      title: "周末作业辅导",
      resident: "李女士",
      contact: "13988887777",
      preferredTime: "本周六上午",
      description: "希望为孩子补一补数学和英语，建立持续结对关系。",
      status: "已派单",
      assignedTeam: "护苗辅导组",
      volunteer: "",
      createdAt: "昨天 18:10",
      hours: 2,
      feedback: "",
      rating: null
    },
    {
      id: "QZ-2403",
      type: "民生代办",
      title: "代取慢病药品",
      resident: "张爷爷",
      contact: "13766665555",
      preferredTime: "今天上午",
      description: "行动不便，需要帮忙前往附近药房代取处方药并送到家中。",
      status: "服务中",
      assignedTeam: "网格代办组",
      volunteer: "周晨",
      createdAt: "今天 08:00",
      hours: 1,
      feedback: "",
      rating: null
    },
    {
      id: "QZ-2404",
      type: "健康守护",
      title: "血压监测与慢病咨询",
      resident: "陈叔叔",
      contact: "13677776666",
      preferredTime: "明天上午",
      description: "近期血压波动较大，希望上门帮助测量并进行简单健康提醒。",
      status: "待评价",
      assignedTeam: "健康守护组",
      volunteer: "陈雅",
      createdAt: "03 月 31 日",
      hours: 1.2,
      feedback: "",
      rating: null
    },
    {
      id: "QZ-2405",
      type: "数字助老",
      title: "微信挂号教学",
      resident: "刘阿姨",
      contact: "13599998888",
      preferredTime: "已完成",
      description: "教授手机医院挂号和检查报告查询，形成图文步骤卡。",
      status: "已闭环",
      assignedTeam: "数字帮扶小队",
      volunteer: "林川",
      createdAt: "03 月 29 日",
      hours: 1.8,
      feedback: "志愿者讲解耐心，操作卡片也很清楚。",
      rating: 5
    }
  ],
  stories: [
    {
      title: "社区记忆计划",
      intro: "为 50 位老人拍摄肖像、记录口述历史，让社区故事从纸面走到屏幕里。"
    },
    {
      title: "邻里共生计划",
      intro: "季度活动由青年主导设计，让居民从被动参与变成共创者。"
    }
  ],
  alerts: [
    {
      title: "2 栋楼道堆物",
      detail: "需要协调物业与网格志愿者完成安全劝导。"
    },
    {
      title: "独居老人回访",
      detail: "本周需完成 6 户电话关怀与 2 户上门走访。"
    }
  ]
};

const heroCard = document.getElementById("heroCard");
const homePanel = document.getElementById("homePanel");
const servicesPanel = document.getElementById("servicesPanel");
const activitiesPanel = document.getElementById("activitiesPanel");
const profilePanel = document.getElementById("profilePanel");
const requestSheet = document.getElementById("requestSheet");
const reviewSheet = document.getElementById("reviewSheet");
const requestForm = document.getElementById("requestForm");
const reviewForm = document.getElementById("reviewForm");
const toast = document.getElementById("toast");

let state = loadState();
let toastTimer = null;

renderApp();
bindEvents();

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.requests) && Array.isArray(saved.activities)) {
      return {
        ...cloneData(demoState),
        ...saved,
        requests: saved.requests,
        activities: saved.activities,
        stories: saved.stories || cloneData(demoState.stories),
        alerts: saved.alerts || cloneData(demoState.alerts)
      };
    }
  } catch (error) {
    console.warn("state restore failed", error);
  }

  return cloneData(demoState);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const roleButton = event.target.closest("[data-role]");
    if (roleButton) {
      state.role = roleButton.dataset.role;
      renderApp();
      saveState();
      return;
    }

    const tabButton = event.target.closest("[data-tab]");
    if (tabButton) {
      state.activeTab = tabButton.dataset.tab;
      renderApp();
      saveState();
      return;
    }

    const action = event.target.closest("[data-action]");
    if (!action) {
      return;
    }

    handleAction(action);
  });

  requestForm.addEventListener("submit", handleRequestSubmit);
  reviewForm.addEventListener("submit", handleReviewSubmit);
}

function handleAction(button) {
  const { action, sheet, type, id, activityId } = button.dataset;

  if (action === "openSheet") {
    openSheet(sheet, type);
    return;
  }

  if (action === "closeSheet") {
    closeSheets();
    return;
  }

  if (action === "dispatch") {
    dispatchRequest(id);
    return;
  }

  if (action === "claim") {
    claimRequest(id);
    return;
  }

  if (action === "complete") {
    completeRequest(id);
    return;
  }

  if (action === "openReview") {
    openReviewSheet(id);
    return;
  }

  if (action === "jumpTab") {
    state.activeTab = button.dataset.targetTab;
    renderApp();
    saveState();
    return;
  }

  if (action === "joinActivity") {
    toggleActivity(activityId);
    return;
  }

  if (action === "announce") {
    showToast("活动发布建议在后续社区后台扩展中完成");
    return;
  }

  if (action === "resetDemo") {
    state = cloneData(demoState);
    closeSheets();
    renderApp();
    saveState();
    showToast("演示数据已重置");
  }
}

function renderApp() {
  renderHero();
  renderRolePills();
  renderTabs();
  renderPanels();
}

function renderHero() {
  const copy = roleCopy[state.role];
  const metrics = getHeroMetrics(state.role);

  heroCard.innerHTML = `
    <p class="eyebrow">${copy.label}</p>
    <h2 class="hero-title">${copy.title}</h2>
    <p class="hero-copy">${copy.copy}</p>
    <div class="metric-row">
      ${metrics
        .map(
          (item) => `
            <div class="metric-chip">
              <span class="metric-value">${item.value}</span>
              <span class="metric-label">${item.label}</span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderRolePills() {
  document.querySelectorAll(".role-pill").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.role === state.role);
  });
}

function renderTabs() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === state.activeTab);
  });

  document.querySelectorAll(".panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `${state.activeTab}Panel`);
  });
}

function renderPanels() {
  homePanel.innerHTML = renderHomePanel();
  servicesPanel.innerHTML = renderServicesPanel();
  activitiesPanel.innerHTML = renderActivitiesPanel();
  profilePanel.innerHTML = renderProfilePanel();
}

function renderHomePanel() {
  if (state.role === "resident") {
    const residentRequests = [...state.requests].slice(0, 3);
    return `
      <section class="card">
        <div class="section-head">
          <div>
            <p class="kicker">居民快捷入口</p>
            <h3 class="section-title">今天先从一件小事开始</h3>
          </div>
        </div>
        <div class="action-grid">
          <button class="action-card" type="button" data-action="openSheet" data-sheet="request" data-type="数字助老">
            <p class="kicker">快捷发起</p>
            <h3>数字助老</h3>
            <p>适合手机使用、线上缴费、挂号等需求。</p>
          </button>
          <button class="action-card" type="button" data-action="openSheet" data-sheet="request" data-type="民生代办">
            <p class="kicker">高频需求</p>
            <h3>一键代办</h3>
            <p>代取药、代购生活物资、上门跑腿都可发起。</p>
          </button>
          <button class="action-card" type="button" data-action="jumpTab" data-target-tab="activities">
            <p class="kicker">社区参与</p>
            <h3>报名活动</h3>
            <p>查看本周文化活动和长辈课堂，线上直接报名。</p>
          </button>
          <button class="action-card" type="button" data-action="jumpTab" data-target-tab="services">
            <p class="kicker">服务追踪</p>
            <h3>查看进度</h3>
            <p>从提交到评价，所有状态都能在手机里看到。</p>
          </button>
        </div>
      </section>

      <section class="card">
        <div class="section-head">
          <div>
            <p class="kicker">我的服务</p>
            <h3 class="section-title">最近三条进度</h3>
          </div>
          <button class="tag-button" type="button" data-action="jumpTab" data-target-tab="services">查看全部</button>
        </div>
        <div class="request-list">${renderRequestCards(residentRequests, "resident")}</div>
      </section>

      <section class="card">
        <div class="section-head">
          <div>
            <p class="kicker">活动推荐</p>
            <h3 class="section-title">本周社区现场</h3>
          </div>
        </div>
        <div class="activity-list">${renderActivityCards(state.activities.slice(0, 2))}</div>
      </section>

      <section class="card">
        <div class="section-head">
          <div>
            <p class="kicker">文化铸魂</p>
            <h3 class="section-title">社区记忆与邻里共创</h3>
          </div>
        </div>
        <div class="story-grid">
          ${state.stories
            .map(
              (story) => `
                <article class="story-card">
                  <div class="story-strip"></div>
                  <h3>${story.title}</h3>
                  <p class="story-copy">${story.intro}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </section>
    `;
  }

  if (state.role === "volunteer") {
    const tasks = state.requests.filter((item) => ["已派单", "服务中", "待评价"].includes(item.status)).slice(0, 3);
    return `
      <section class="card">
        <div class="section-head">
          <div>
            <p class="kicker">任务概览</p>
            <h3 class="section-title">今天需要推进的服务</h3>
          </div>
        </div>
        <div class="data-grid">
          ${renderVolunteerValueCards()}
        </div>
      </section>

      <section class="card">
        <div class="section-head">
          <div>
            <p class="kicker">待办任务</p>
            <h3 class="section-title">按专业快速接单</h3>
          </div>
          <button class="tag-button" type="button" data-action="jumpTab" data-target-tab="services">任务大厅</button>
        </div>
        <div class="request-list">${renderRequestCards(tasks, "volunteer")}</div>
      </section>

      <section class="card">
        <div class="section-head">
          <div>
            <p class="kicker">成长路径</p>
            <h3 class="section-title">培训与实践节奏</h3>
          </div>
        </div>
        <div class="training-grid">
          <div class="training-step">
            <strong>第 1 步 - 岗前培训</strong>
            <p class="training-copy">熟悉社区规则、入户安全和沟通边界，确保服务不越位。</p>
          </div>
          <div class="training-step">
            <strong>第 2 步 - 专业派单</strong>
            <p class="training-copy">根据计算机、心理、管理、护理等专业能力领取任务。</p>
          </div>
          <div class="training-step">
            <strong>第 3 步 - 服务记录</strong>
            <p class="training-copy">提交服务回执、沉淀时长和案例，形成长期帮扶档案。</p>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <section class="card">
      <div class="section-head">
        <div>
          <p class="kicker">社区看板</p>
          <h3 class="section-title">今日派单与治理态势</h3>
        </div>
      </div>
      <div class="data-grid">
        ${renderCommunityValueCards()}
      </div>
    </section>

    <section class="card">
      <div class="section-head">
        <div>
          <p class="kicker">需求池</p>
          <h3 class="section-title">待派单重点工单</h3>
        </div>
        <button class="tag-button" type="button" data-action="jumpTab" data-target-tab="services">前往处理</button>
      </div>
      <div class="request-list">${renderRequestCards(getPendingDispatch(), "community")}</div>
    </section>

    <section class="card">
      <div class="section-head">
        <div>
          <p class="kicker">网格协同</p>
          <h3 class="section-title">本周治理提醒</h3>
        </div>
      </div>
      <div class="alert-list">
        ${state.alerts
          .map(
            (alert) => `
              <article class="alert-card">
                <p class="kicker">网格预警</p>
                <h3>${alert.title}</h3>
                <p class="alert-copy">${alert.detail}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="card">
      <div class="section-head">
        <div>
          <p class="kicker">阶段目标</p>
          <h3 class="section-title">先跑通，再放大</h3>
        </div>
      </div>
      <div class="goal-grid">
        <article class="goal-card">
          <h3>启动期</h3>
          <p class="goal-copy">先把居民提需求、社区派单、志愿者服务、居民评价 4 个节点做顺。</p>
        </article>
        <article class="goal-card">
          <h3>提升期</h3>
          <p class="goal-copy">加入活动报名、数字助老专区、隐患上报和可视化报表，形成完整产品故事。</p>
        </article>
      </div>
    </section>
    `;
}

function renderServicesPanel() {
  if (state.role === "resident") {
    return `
      <section class="card">
        <div class="section-head">
          <div>
            <p class="kicker">提需求</p>
            <h3 class="section-title">服务类型入口</h3>
          </div>
        </div>
        <div class="action-grid">
          ${Object.keys(dispatchMap)
            .map(
              (type) => `
                <button class="action-card" type="button" data-action="openSheet" data-sheet="request" data-type="${type}">
                  <p class="kicker">${dispatchMap[type]}</p>
                  <h3>${type}</h3>
                  <p>点击后直接预填需求类型，适合移动端快速发起。</p>
                </button>
              `
            )
            .join("")}
        </div>
      </section>

      <section class="card">
        <div class="section-head">
          <div>
            <p class="kicker">服务闭环</p>
            <h3 class="section-title">我的全部工单</h3>
          </div>
        </div>
        <div class="request-list">${renderRequestCards(state.requests, "resident")}</div>
      </section>
    `;
  }

  if (state.role === "volunteer") {
    const tasks = state.requests.filter((item) => ["已派单", "服务中", "待评价"].includes(item.status));
    return `
      <section class="card">
        <div class="section-head">
          <div>
            <p class="kicker">任务大厅</p>
            <h3 class="section-title">按状态推进服务</h3>
          </div>
        </div>
        <div class="request-list">${renderRequestCards(tasks, "volunteer")}</div>
      </section>
    `;
  }

  return `
    <section class="card">
      <div class="section-head">
        <div>
          <p class="kicker">轻量派单台</p>
          <h3 class="section-title">需求分流与进度跟踪</h3>
        </div>
      </div>
      <div class="request-list">${renderRequestCards(state.requests, "community")}</div>
    </section>
  `;
}

function renderActivitiesPanel() {
  return `
    <section class="card">
      <div class="section-head">
        <div>
          <p class="kicker">青年主导</p>
          <h3 class="section-title">社区活动清单</h3>
        </div>
        ${state.role === "community" ? '<button class="tag-button" type="button" data-action="announce">发布活动</button>' : ""}
      </div>
      <div class="activity-list">${renderActivityCards(state.activities)}</div>
    </section>

    <section class="card">
      <div class="section-head">
        <div>
          <p class="kicker">产品延展</p>
          <h3 class="section-title">后续可以接上的模块</h3>
        </div>
      </div>
      <div class="goal-grid">
        <article class="goal-card">
          <h3>社区记忆库</h3>
          <p class="goal-copy">沉淀老人肖像、口述史视频、居民故事合集，强化文化认同。</p>
        </article>
        <article class="goal-card">
          <h3>青春议事会</h3>
          <p class="goal-copy">把居民建议、议题投票和反馈追踪延伸成社区共治专区。</p>
        </article>
      </div>
    </section>
  `;
}

function renderProfilePanel() {
  const average = averageRating();
  return `
    <section class="profile-hero">
      <div class="profile-meta">
        <div>
          <p class="kicker">项目名片</p>
          <h3>${roleCopy[state.role].label}</h3>
        </div>
        <span class="mini-tag">满意度 ${average}</span>
      </div>
      <p class="profile-copy">当前这版是手机优先的 H5 原型，适合答辩展示、前期路演和功能走查。后续可以把这里接成正式账号中心、积分体系和操作手册入口。</p>
      <div class="action-row">
        <button class="secondary-button" type="button" data-action="resetDemo">重置演示数据</button>
        <button class="primary-button" type="button" data-action="openSheet" data-sheet="request">再发起一条服务</button>
      </div>
    </section>

    <section class="card">
      <div class="section-head">
        <div>
          <p class="kicker">项目路径</p>
          <h3 class="section-title">三阶段推进逻辑</h3>
        </div>
      </div>
      <div class="timeline">
        <article class="timeline-step">
          <strong>阶段 1 - 启动闭环</strong>
          <p class="section-subtitle">围绕需求提报、派单、执行、评价建立最小产品闭环。</p>
        </article>
        <article class="timeline-step">
          <strong>阶段 2 - 服务扩展</strong>
          <p class="section-subtitle">加入数字助老专区、结对帮扶档案、网格隐患上报和活动报名。</p>
        </article>
        <article class="timeline-step">
          <strong>阶段 3 - 数据复盘</strong>
          <p class="section-subtitle">输出居民满意度、志愿服务时长、需求完成率等可视化成果。</p>
        </article>
      </div>
    </section>

    <section class="card">
      <div class="section-head">
        <div>
          <p class="kicker">团队分工</p>
          <h3 class="section-title">与文档保持一致的 5 组结构</h3>
        </div>
      </div>
      <div class="goal-grid">
        <article class="goal-card">
          <h3>数字技术组</h3>
          <p class="goal-copy">负责 H5、数据台账、宣传素材、数字助老操作卡。</p>
        </article>
        <article class="goal-card">
          <h3>精准帮扶组</h3>
          <p class="goal-copy">负责青心护苗、健康守护、民生代办等长期服务场景。</p>
        </article>
        <article class="goal-card">
          <h3>网格治理组</h3>
          <p class="goal-copy">负责隐患上报、需求走访、居民信息更新和问题协同反馈。</p>
        </article>
        <article class="goal-card">
          <h3>文化创意组</h3>
          <p class="goal-copy">负责社区记忆工程、主题活动、视觉内容和空间焕新。</p>
        </article>
      </div>
    </section>
  `;
}

function renderVolunteerValueCards() {
  const pending = state.requests.filter((item) => item.status === "已派单").length;
  const active = state.requests.filter((item) => item.status === "服务中").length;
  const hours = totalServiceHours();
  const rate = positiveRate();
  return [
    { title: pending, label: "待接任务" },
    { title: active, label: "进行中" },
    { title: `${hours}h`, label: "累计时长" },
    { title: `${rate}%`, label: "好评率" }
  ]
    .map(
      (item) => `
        <article class="value-card">
          <strong>${item.title}</strong>
          <span>${item.label}</span>
        </article>
      `
    )
    .join("");
}

function renderCommunityValueCards() {
  const total = state.requests.length;
  const pending = getPendingDispatch().length;
  const active = state.requests.filter((item) => ["已派单", "服务中", "待评价"].includes(item.status)).length;
  const closed = state.requests.filter((item) => item.status === "已闭环").length;

  return [
    { title: pending, label: "待派单" },
    { title: active, label: "跟进中" },
    { title: `${responseRate()}%`, label: "响应率" },
    { title: `${Math.round((closed / total) * 100) || 0}%`, label: "闭环率" }
  ]
    .map(
      (item) => `
        <article class="value-card">
          <strong>${item.title}</strong>
          <span>${item.label}</span>
        </article>
      `
    )
    .join("");
}

function renderRequestCards(requests, role) {
  if (!requests.length) {
    return `
      <div class="empty-card">
        <p class="empty-copy">当前没有需要展示的工单，适合继续补充模拟数据或发起一条新需求。</p>
      </div>
    `;
  }

  return requests
    .map((request) => {
      const status = statusMeta[request.status] || statusMeta["待派单"];
      return `
        <article class="request-card">
          <div class="request-top">
            <div>
              <div class="request-title-row">
                <span class="badge">${request.type}</span>
                <span class="status-badge tone-${status.tone}">${request.status}</span>
              </div>
              <h3>${request.title}</h3>
              <p class="request-meta">${status.note}</p>
            </div>
          </div>
          <div class="detail-grid">
            <div class="detail-item">
              <strong>联系人</strong>
              <span>${request.resident}</span>
            </div>
            <div class="detail-item">
              <strong>期望时间</strong>
              <span>${request.preferredTime}</span>
            </div>
            <div class="detail-item">
              <strong>派发小组</strong>
              <span>${request.assignedTeam || "待匹配"}</span>
            </div>
            <div class="detail-item">
              <strong>执行志愿者</strong>
              <span>${request.volunteer || "待接单"}</span>
            </div>
          </div>
          <div class="action-row">${renderRequestActions(request, role)}</div>
        </article>
      `;
    })
    .join("");
}

function renderRequestActions(request, role) {
  if (role === "resident") {
    const reviewButton =
      request.status === "待评价"
        ? `<button class="primary-button" type="button" data-action="openReview" data-id="${request.id}">提交评价</button>`
        : "";

    const repeatButton = `<button class="secondary-button" type="button" data-action="openSheet" data-sheet="request" data-type="${request.type}">再发起类似需求</button>`;
    return `${reviewButton}${repeatButton}`;
  }

  if (role === "volunteer") {
    if (request.status === "已派单") {
      return `<button class="primary-button" type="button" data-action="claim" data-id="${request.id}">接单服务</button>`;
    }

    if (request.status === "服务中") {
      return `<button class="primary-button" type="button" data-action="complete" data-id="${request.id}">完成服务</button>`;
    }

    return `<button class="secondary-button" type="button" data-action="jumpTab" data-target-tab="profile">查看成果沉淀</button>`;
  }

  if (request.status === "待派单") {
    return `<button class="primary-button" type="button" data-action="dispatch" data-id="${request.id}">立即派单</button>`;
  }

  return `<button class="secondary-button" type="button" data-action="jumpTab" data-target-tab="home">查看跟踪看板</button>`;
}

function renderActivityCards(activities) {
  return activities
    .map((activity) => {
      const joined = activity.joinedBy.includes(state.role);
      const buttonLabel =
        state.role === "community"
          ? "查看活动安排"
          : joined
            ? "已加入"
            : state.role === "volunteer"
              ? "报名支援"
              : "报名参加";

      return `
        <article class="activity-card">
          <div class="activity-top">
            <span class="badge">${activity.type}</span>
            <span class="mini-tag">${activity.participants} 人</span>
          </div>
          <h3>${activity.title}</h3>
          <p class="section-subtitle">${activity.intro}</p>
          <div class="detail-grid">
            <div class="detail-item">
              <strong>时间</strong>
              <span>${activity.date}</span>
            </div>
            <div class="detail-item">
              <strong>地点</strong>
              <span>${activity.location}</span>
            </div>
          </div>
          <div class="action-row">
            <button class="${joined ? "secondary-button" : "primary-button"}" type="button" data-action="joinActivity" data-activity-id="${activity.id}">${buttonLabel}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function getHeroMetrics(role) {
  if (role === "resident") {
    return [
      { value: state.requests.filter((item) => ["待派单", "已派单", "服务中", "待评价"].includes(item.status)).length, label: "待跟进" },
      { value: state.requests.filter((item) => item.status === "已闭环").length, label: "已闭环" },
      { value: `${averageRating()}`, label: "满意度" }
    ];
  }

  if (role === "volunteer") {
    return [
      { value: state.requests.filter((item) => item.status === "已派单").length, label: "待接任务" },
      { value: `${totalServiceHours()}h`, label: "累计服务" },
      { value: `${positiveRate()}%`, label: "好评率" }
    ];
  }

  return [
    { value: getPendingDispatch().length, label: "待派单" },
    { value: `${responseRate()}%`, label: "响应率" },
    { value: `${averageRating()}`, label: "居民评分" }
  ];
}

function getPendingDispatch() {
  return state.requests.filter((item) => item.status === "待派单");
}

function averageRating() {
  const rated = state.requests.filter((item) => item.rating);
  if (!rated.length) {
    return "0.0";
  }

  const avg = rated.reduce((sum, item) => sum + item.rating, 0) / rated.length;
  return avg.toFixed(1);
}

function totalServiceHours() {
  return state.requests.reduce((sum, item) => sum + (item.hours || 0), 0).toFixed(1);
}

function positiveRate() {
  const rated = state.requests.filter((item) => item.rating);
  if (!rated.length) {
    return 0;
  }

  const positive = rated.filter((item) => item.rating >= 4).length;
  return Math.round((positive / rated.length) * 100);
}

function responseRate() {
  const total = state.requests.length;
  if (!total) {
    return 0;
  }

  const responded = state.requests.filter((item) => item.status !== "待派单").length;
  return Math.round((responded / total) * 100);
}

function openSheet(sheetName, type) {
  closeSheets();

  if (sheetName === "request") {
    requestForm.reset();
    if (type) {
      requestForm.elements.type.value = type;
    }
    requestSheet.classList.remove("hidden");
    requestSheet.setAttribute("aria-hidden", "false");
    return;
  }

  if (sheetName === "review") {
    reviewSheet.classList.remove("hidden");
    reviewSheet.setAttribute("aria-hidden", "false");
  }
}

function openReviewSheet(requestId) {
  reviewForm.reset();
  reviewForm.elements.requestId.value = requestId;
  openSheet("review");
}

function closeSheets() {
  requestSheet.classList.add("hidden");
  requestSheet.setAttribute("aria-hidden", "true");
  reviewSheet.classList.add("hidden");
  reviewSheet.setAttribute("aria-hidden", "true");
}

function handleRequestSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);

  const request = {
    id: `QZ-${String(Date.now()).slice(-4)}`,
    type: formData.get("type"),
    title: formData.get("title").trim(),
    resident: formData.get("resident").trim(),
    contact: formData.get("contact").trim(),
    preferredTime: formData.get("preferredTime").trim(),
    description: formData.get("description").trim(),
    status: "待派单",
    assignedTeam: "待匹配",
    volunteer: "",
    createdAt: "刚刚提交",
    hours: 1.5,
    feedback: "",
    rating: null
  };

  state.requests.unshift(request);
  state.activeTab = "services";
  state.role = "resident";
  event.currentTarget.reset();
  closeSheets();
  renderApp();
  saveState();
  showToast("需求已提交，进入待派单状态");
}

function handleReviewSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const request = state.requests.find((item) => item.id === formData.get("requestId"));

  if (!request) {
    return;
  }

  request.rating = Number(formData.get("rating"));
  request.feedback = formData.get("feedback").trim() || "居民已完成满意度反馈。";
  request.status = "已闭环";

  closeSheets();
  renderApp();
  saveState();
  showToast("感谢评价，服务已形成完整闭环");
}

function dispatchRequest(id) {
  const request = state.requests.find((item) => item.id === id);
  if (!request) {
    return;
  }

  request.status = "已派单";
  request.assignedTeam = dispatchMap[request.type] || "综合服务组";
  renderApp();
  saveState();
  showToast(`已派单到${request.assignedTeam}`);
}

function claimRequest(id) {
  const request = state.requests.find((item) => item.id === id);
  if (!request) {
    return;
  }

  request.status = "服务中";
  request.volunteer = volunteerRoster[(state.requests.findIndex((item) => item.id === id) + 1) % volunteerRoster.length];
  renderApp();
  saveState();
  showToast(`${request.volunteer} 已接单，进入服务中`);
}

function completeRequest(id) {
  const request = state.requests.find((item) => item.id === id);
  if (!request) {
    return;
  }

  request.status = "待评价";
  renderApp();
  saveState();
  showToast("服务已完成，等待居民评价");
}

function toggleActivity(activityId) {
  const activity = state.activities.find((item) => item.id === activityId);
  if (!activity) {
    return;
  }

  if (state.role === "community") {
    showToast("社区端适合查看安排与后续扩展发布能力");
    return;
  }

  const joined = activity.joinedBy.includes(state.role);
  if (joined) {
    activity.joinedBy = activity.joinedBy.filter((role) => role !== state.role);
    activity.participants = Math.max(activity.participants - 1, 0);
    showToast("已取消报名");
  } else {
    activity.joinedBy.push(state.role);
    activity.participants += 1;
    showToast("报名成功，活动已加入日程");
  }

  renderApp();
  saveState();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}
