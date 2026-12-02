/* ==========================================================================
   ★ 简历数据 —— 替换或新增岗位版本，只需要修改本文件
   - 支持双岗位档案（sales: 企业销售 / 商务拓展实习生；design: 视觉设计）
   - 文本字段可写成字符串，或写成 { zh: '中文', en: 'English' } 支持中英切换
   - level：0–100，用于技能气泡大小与分段进度
   - works[].cover 留空时自动生成瑞士几何占位图；填图片路径即显示真实封面
   - works[].url 存在时显示「打开项目演示 ↗」直达链接与 LIVE DEMO 徽标
   ========================================================================== */
window.RESUME_DEFAULT_ROLE = 'sales';

window.RESUME_PROFILES = {
  /* ---------------- 1. 企业销售 / 商务拓展实习生（默认） ---------------- */
  sales: {
    meta: {
      title: { zh: '包云涛 — 企业销售 / 商务拓展实习简历', en: 'Bao Yuntao — Enterprise Sales & BD Resume' },
      defaultLang: 'zh',
      year: 2026
    },

    theme: {
      accent: '#205B93',      // 商务深海蓝
      accentDark: '#4D94D4',  // 暗色模式提亮蓝，保证对比度
      defaultMode: 'light'
    },

    profile: {
      name: { zh: '包云涛', en: 'Bao Yuntao' },
      altName: { zh: 'BAO YUNTAO', en: '包云涛' },
      initials: 'BY',
      role: {
        zh: '企业销售 / 商务拓展实习生',
        en: 'Enterprise Sales / Business Development Intern'
      },
      tagline: {
        zh: '主动约谈破冰，把多方沟通推进到合作落地。',
        en: 'Proactive outreach, multi-party follow-through, and reliable on-site delivery.'
      },
      status: { zh: '南京航空航天大学 · 2028 届本科生', en: 'NUAA · B.A. Class of 2028' },
      location: { zh: '江苏 · 南京', en: 'Nanjing, China' },
      email: '1756033144@qq.com',
      avatar: 'assets/avatar.jpg',
      links: [
        { label: { zh: 'AI 题库项目演示', en: 'AI Quiz Web App Demo' }, url: 'https://aqscholar.github.io/party-study-practice/' }
      ]
    },

    about: {
      statement: {
        zh: '从主动联络陌生商户约谈，到对接商户、后援会、制作方与商场四方推进方案落地，我习惯把每一次商务沟通落到可复用的执行结果上，并用 AI 工具辅助提效。',
        en: 'From cold outreach and face-to-face merchant pitches to aligning merchants, fan clubs, vendors and mall ops — I turn commercial conversations into repeatable on-site delivery, backed by practical AI tools.'
      },
      stats: [
        { value: 2357, suffix: '', label: { zh: '道去重题目 · AI 手机端题库工具', en: 'deduplicated questions · AI web quiz app' } },
        { value: 4, suffix: '', label: { zh: '方协作对接 · 商户/后援会/制作方/现场', en: 'stakeholder sides aligned end-to-end' } },
        { value: 2, suffix: '', label: { zh: '段实战经历 · 商务实践与企业实习', en: 'hands-on BD & enterprise internship roles' } }
      ],
      highlights: [
        {
          title: { zh: '商户开发与主动约谈', en: 'Merchant outreach & pitching' },
          desc: {
            zh: '通过商家官方公布的联系方式主动联络并预约面谈。面谈时展示团队过往活动案例，结合现场布置、指引标识和应援物料说明团队服务能力，与商户确认合作意向及下一步安排。',
            en: 'Proactively contacted merchants via official channels to book face-to-face meetings; presented past cases alongside venue setup, wayfinding and merch to confirm partnership intent and next steps.'
          }
        },
        {
          title: { zh: '多方方案跟进与持续合作', en: 'Proposal follow-through & retention' },
          desc: {
            zh: '商户明确意向后与团队共同准备方案，统筹对接商户、后援会、物料制作方及现场人员，汇总各方确认结果并及时向商场汇报筹备进度与变更，推动既有合作方继续开展后续场次。',
            en: 'Co-prepared proposals once intent was confirmed; coordinated merchants, fan clubs, fabricators and on-site staff, reported progress/changes to the mall, and continued with repeat partners on subsequent events.'
          }
        },
        {
          title: { zh: '现场应急协调与建档复盘', en: 'On-site crisis handling & playbook' },
          desc: {
            zh: '物料制作完成后遇到人物画面临时调整，先与未到场的后援会确认需撤下画面，再协调现场撤换，保持原有布置规模和视觉效果；活动后将限制记入档案，供下次制作前逐项确认。',
            en: 'Handled last-minute artwork changes on-site by confirming removals with off-site fan clubs first and coordinating swaps without compromising scale or visuals; logged constraints into a pre-production checklist.'
          }
        },
        {
          title: { zh: 'AI 工具实战与商业物料交付', en: 'AI prototyping & commercial collateral' },
          desc: {
            zh: '用自然语言由 AI 辅助将 5 份 Word 题库整理为 2,357 题手机端练习网页；同时具备海报、品牌物料与短视频实战交付能力，让客户提案与宣传支持更直观高效。',
            en: 'Built a 2,357-question mobile study web app from 5 Word banks using natural-language AI workflows, paired with commercial poster, collateral and video editing skills for clearer client pitches.'
          }
        }
      ]
    },

    skills: {
      categories: [
        {
          id: 'bd',
          name: { zh: '商务拓展与面谈', en: 'BD & Pitching' },
          sub: 'BD & Pitching',
          desc: { zh: '陌生破冰、预约面谈、案例呈现与意向推进。', en: 'Cold outreach, meetings, case pitching and next-step closing.' },
          items: [
            { name: { zh: '商户主动联络', en: 'Merchant Outreach' }, level: 90, label: { zh: '实战', en: 'Hands-on' } },
            { name: { zh: '预约面谈演示', en: 'Meeting & Pitch' }, level: 88, label: { zh: '实战', en: 'Hands-on' } },
            { name: { zh: '服务方案讲解', en: 'Solution Briefing' }, level: 86, label: { zh: '实战', en: 'Hands-on' } },
            { name: { zh: '合作意向确认', en: 'Intent Closing' }, level: 84, label: { zh: '实战', en: 'Hands-on' } }
          ]
        },
        {
          id: 'ops',
          name: { zh: '合作跟进与协调', en: 'Follow-up & Ops' },
          sub: 'Follow-up & Ops',
          desc: { zh: '跨方沟通汇总、进度同步、现场应变与复盘建档。', en: 'Cross-party alignment, progress reporting, swaps and playbooks.' },
          items: [
            { name: { zh: '多方对接汇总', en: 'Multi-party Sync' }, level: 92, label: { zh: '核心', en: 'Core' } },
            { name: { zh: '商场进度汇报', en: 'Venue Reporting' }, level: 85, label: { zh: '实战', en: 'Hands-on' } },
            { name: { zh: '现场应急撤换', en: 'On-site Swaps' }, level: 88, label: { zh: '实战', en: 'Hands-on' } },
            { name: { zh: '限制建档复盘', en: 'Checklist Archive' }, level: 86, label: { zh: '实战', en: 'Hands-on' } }
          ]
        },
        {
          id: 'ai',
          name: { zh: 'AI 应用与提效', en: 'AI Productivity' },
          sub: 'AI Productivity',
          desc: { zh: '用自然语言驱动 AI 搭建实用工具、处理业务数据。', en: 'Natural-language AI tool building and data cleanup.' },
          items: [
            { name: { zh: '自然语言拆需求', en: 'Prompt Spec' }, level: 86, label: { zh: '实战', en: 'Hands-on' } },
            { name: { zh: 'AI 辅助建工具', en: 'AI Web Build' }, level: 84, label: { zh: '实战', en: 'Hands-on' } },
            { name: { zh: '题库清洗去重', en: 'Data Deduplication' }, level: 82, label: { zh: '实战', en: 'Hands-on' } },
            { name: { zh: '抽题规则调优', en: 'Rule Iteration' }, level: 80, label: { zh: '实战', en: 'Hands-on' } }
          ]
        },
        {
          id: 'visual',
          name: { zh: '商业物料与交付', en: 'Collateral & Media' },
          sub: 'Collateral & Media',
          desc: { zh: '兼备海报、物料与短视频交付，配合业务快速改稿。', en: 'Posters, event collateral and short-form video delivery.' },
          items: [
            { name: 'Photoshop', level: 88, label: { zh: '熟练', en: 'Fluent' } },
            { name: { zh: '剪映 / PR', en: 'CapCut / PR' }, level: 85, label: { zh: '熟练', en: 'Fluent' } },
            { name: { zh: '需求改稿迭代', en: 'Fast Revision' }, level: 88, label: { zh: '实战', en: 'Hands-on' } }
          ]
        }
      ]
    },

    experience: [
      {
        type: 'work',
        tag: { zh: '商务实践', en: 'BD Practice' },
        period: { zh: '2026.10 — 至今', en: '2026.10 — Now' },
        org: { zh: '南京盲盒音乐歌迷会系列活动', en: 'Nanjing Blind-Box Music Fan Events' },
        role: { zh: '商户拓展与活动执行 · 参与南京六角广场多场活动', en: 'Merchant Outreach & Event Execution · Liujiao Plaza, Nanjing' },
        points: [
          {
            title: { zh: '商户开发与面谈', en: 'Outreach & Pitch' },
            text: {
              zh: '通过商家官方公布的联系方式主动联络、预约面谈。面谈时展示团队过往活动案例，结合现场布置、指引标识和应援物料，说明团队能提供的服务，与商户确认合作意向及下一步安排。',
              en: 'Proactively reached out via official channels to schedule meetings; presented past cases alongside venue setup, wayfinding and merch to explain services and confirm intent and next steps.'
            }
          },
          {
            title: { zh: '方案与合作跟进', en: 'Follow-through' },
            text: {
              zh: '商户明确意向后，与团队共同准备活动方案，对接商户、后援会、物料制作方及现场人员。汇总各方确认结果，及时向商场汇报筹备进度和变更事项。团队与既有合作方继续开展后续场次。',
              en: 'Prepared proposals with the team once intent was confirmed; aligned merchants, fan clubs, vendors and crew, reported progress/changes to the mall, and continued with repeat partners on follow-up events.'
            }
          },
          {
            title: { zh: '现场协调', en: 'On-site Ops' },
            text: {
              zh: '物料制作完成后遇到人物画面临时调整，先与未到场的后援会确认需撤下的画面，再协调现场撤换，保持原有布置规模和视觉效果。活动后将限制记入档案，供下次制作前逐项确认。',
              en: 'Managed last-minute portrait artwork adjustments by confirming removals with off-site fan clubs first and swapping on-site while preserving layout scale and visuals; archived constraints for future pre-checks.'
            }
          }
        ]
      },
      {
        type: 'work',
        tag: { zh: '实习经历', en: 'Internship' },
        period: '2026.07 — 2026.08',
        org: { zh: '江苏擎动科技有限公司', en: 'Jiangsu Qingdong Technology' },
        role: { zh: '平面设计与后期剪辑实习生', en: 'Graphic Design & Video Editing Intern' },
        points: [
          {
            title: { zh: '业务物料制作', en: 'Collateral' },
            text: {
              zh: '按业务需求制作宣传海报、品牌及活动物料，围绕客户与业务场景完成多版调整修改。',
              en: 'Produced promo posters, brand visuals and event collateral per business requirements across multiple feedback rounds.'
            }
          },
          {
            title: { zh: '短视频交付', en: 'Video Delivery' },
            text: {
              zh: '负责宣传视频和短视频的剪辑、字幕与成片交付，根据反馈高效推进版本迭代。',
              en: 'Handled promo and short-form video editing, captioning and final delivery, iterating quickly on feedback.'
            }
          }
        ]
      },
      {
        type: 'edu',
        tag: { zh: '教育背景', en: 'Education' },
        period: { zh: '2024.09 — 2028.06（预计）', en: '2024.09 — 2028.06 (Expected)' },
        org: { zh: '南京航空航天大学', en: 'Nanjing Univ. of Aeronautics & Astronautics' },
        role: { zh: '戏剧影视美术设计 · 本科在读', en: 'B.A. Theatre, Film & TV Art Design · Undergraduate' },
        points: [
          {
            title: { zh: '复合背景', en: 'Background' },
            text: {
              zh: '南京 · 2028 届本科在读（211 / 双一流），将空间与视觉表达能力迁移至商户拓展、方案呈现与线下活动落地执行。',
              en: 'Nanjing · Class of 2028 (211 / Double First-Class), applying spatial and visual presentation skills to merchant outreach, pitching and live event delivery.'
            }
          }
        ]
      }
    ],

    works: [
      {
        title: { zh: '手机端题库练习工具', en: 'Mobile Quiz Practice Web App' },
        category: { zh: 'AI 应用项目', en: 'AI Application' },
        year: '2026',
        cover: '',
        hue: 210,
        url: 'https://aqscholar.github.io/party-study-practice/',
        urlLabel: { zh: '打开项目演示 ↗', en: 'Open Live Demo ↗' },
        desc: {
          zh: '将 5 份 Word 题库整理为手机可用的练习网页，收录 2,357 道去重题目。用自然语言描述需求，由 AI 辅助实现每轮 100 题、优先抽取未练题及错题复练，逐轮调整抽题规则。',
          en: 'Converted 5 Word question banks into a mobile-ready web quiz app with 2,357 deduplicated questions. Described requirements in natural language for AI-assisted builds: 100 questions per round, prioritizing unseen items and mistake review.'
        },
        tags: ['2,357 题去重', 'AI 辅助开发', 'Mobile Web', 'Live Demo']
      },
      {
        title: { zh: '南京六角广场 · 商户开发与合作推进', en: 'Liujiao Plaza · Merchant BD & Follow-up' },
        category: { zh: '商务实践', en: 'BD Practice' },
        year: '2026',
        cover: '',
        hue: 205,
        desc: {
          zh: '【案例占位 · 可配现场图】主动联络商户预约面谈，结合过往案例与布置物料促成合作意向；统筹商户、后援会、制作方与商场进度汇报，推动多场次持续合作。',
          en: '[Case Placeholder] Cold outreach to merchants for meetings; pitched past events and setup collateral to win commitment, aligned 4 parties, and continued with repeat partners across multiple events.'
        },
        tags: ['商户约谈', '四方统筹', '商场汇报', '持续合作']
      },
      {
        title: { zh: '临时画面调整协调与风险建档', en: 'Last-minute Swap & Risk Playbook' },
        category: { zh: '现场协调', en: 'On-site Ops' },
        year: '2026',
        cover: '',
        hue: 195,
        desc: {
          zh: '【案例占位 · 可配现场图】物料制成后遇人物画面临时调整，先与未到场后援会确认范围再协调现场撤换，保住整体视觉与规模，并将限制记入档案供后续制作前逐项确认。',
          en: '[Case Placeholder] Confirmed removal scope with off-site fan clubs first and executed on-site swaps without losing visual scale; archived constraints into a pre-production checklist.'
        },
        tags: ['应急沟通', '现场落地', '复盘建档']
      },
      {
        title: { zh: '江苏擎动科技 · 商业物料与宣传视频', en: 'Qingdong Tech · Collateral & Promo Video' },
        category: { zh: '企业实习', en: 'Enterprise Intern' },
        year: '2026',
        cover: '',
        hue: 220,
        desc: {
          zh: '【案例占位 · 可配物料图】按业务需求交付宣传海报、品牌物料及短视频剪辑字幕成片，结合业务反馈高效完成多版修改。',
          en: '[Case Placeholder] Delivered promo posters, brand collateral and captioned short-form videos aligned to business needs across rapid revision cycles.'
        },
        tags: ['商业海报', '短视频剪辑', '多版迭代']
      }
    ],

    traits: {
      keywords: {
        zh: ['主动破冰', '约谈推进', '多方统筹', '应急协调', '复盘建档', 'AI 赋能', '执行落地', '反馈迭代'],
        en: ['Proactive', 'Client Pitch', 'Alignment', 'Crisis Ops', 'Playbook', 'AI-enabled', 'Delivery', 'Iterative']
      },
      items: [
        {
          title: { zh: '敢于主动破冰，把沟通推到下一步', en: 'Proactive outreach & next-step focus' },
          desc: {
            zh: '能通过官方渠道主动联系陌生商户并预约面谈，善用过往案例与具体物料方案建立信任，在沟通中明确合作意向与下一步落地节点。',
            en: 'Comfortable cold-contacting merchants via official channels to book meetings, using concrete past cases and setup plans to establish trust and lock in next steps.'
          }
        },
        {
          title: { zh: '多方抗压协调，重结果更重复盘', en: 'Multi-party coordination & continuous playbook' },
          desc: {
            zh: '能在商户、后援会、制作方与商场多方之间准确同步信息；遇现场突发变动稳住规模与效果，并养成记录限制档案、持续迭代工具与流程的习惯。',
            en: 'Reliable information hub across merchants, fan clubs, vendors and malls; stays calm under last-minute changes and turns lessons into checklists and practical AI tools.'
          }
        }
      ]
    },

    contact: {
      heading: { zh: ['认真沟通', '推进每一次合作'], en: ['Ready to pitch,', 'ready to deliver'] },
      sub: { zh: '求职方向：企业销售 / 商务拓展实习生（南京 · 随时沟通）。', en: 'Open to Enterprise Sales / BD Internships in Nanjing.' }
    }
  },

  /* ---------------- 2. 视觉设计版（保留原版本供切换） ---------------- */
  design: {
    meta: {
      title: { zh: '包云涛 — 个人简历（视觉设计版）', en: 'Bao Yuntao — Visual Design Resume' },
      defaultLang: 'zh',
      year: 2026
    },

    theme: {
      accent: '#FF3B1F',      // 瑞士红
      accentDark: '#FF5338',
      defaultMode: 'light'
    },

    profile: {
      name: { zh: '包云涛', en: 'Bao Yuntao' },
      altName: { zh: 'BAO YUNTAO', en: '包云涛' },
      initials: 'BY',
      role: {
        zh: '三维视觉设计 · 平面物料与后期剪辑 · AI 创意工作流',
        en: '3D Visual Design · Graphic & Post-production · AI Creative Workflow'
      },
      tagline: {
        zh: '从一张二维图纸，到一个被看见的现场。',
        en: 'From a 2D drawing to a stage the world can see.'
      },
      status: { zh: '南京航空航天大学 · 2028届本科', en: 'NUAA · B.A. Class of 2028' },
      location: { zh: '江苏 · 南京', en: 'Nanjing, China' },
      email: '1756033144@qq.com',
      avatar: 'assets/avatar.jpg',
      links: []
    },

    about: {
      statement: {
        zh: '戏剧影视美术科班出身，我在二维制图、三维空间与 AI 工具链之间来回穿梭，把创意一路推到线下落地的现场。',
        en: 'Trained in theatre & film art design, I move between 2D drafting, 3D space and AI toolchains — pushing ideas all the way to the live venue.'
      },
      stats: [
        { value: 5, suffix: '', label: { zh: '位知名歌手主题活动', en: 'artist fan events' } },
        { value: 9, suffix: '+', label: { zh: '款主力设计软件', en: 'core design tools' } },
        { value: 2, suffix: '', label: { zh: '段实习与实践', en: 'internships & practice' } }
      ],
      highlights: [
        {
          title: { zh: 'AI 工作流实战提效', en: 'AI-powered workflow' },
          desc: {
            zh: '自建 AI 辅助设计工作流，熟练运用 Tripo + Codex + Antigravity 加速三维资产生成与建模，并搭建平面 AI 出图流程，大幅缩短从创意到成品的交付周期。',
            en: 'A self-built AI design pipeline: Tripo + Codex + Antigravity to accelerate 3D asset generation, plus an AI image pipeline for graphics — idea to delivery, much faster.'
          }
        },
        {
          title: { zh: '三维到实时渲染全链路', en: '3D to real-time, end to end' },
          desc: {
            zh: '精通 SketchUp，熟练运用 AutoCAD、Blender、Twinmotion 并具备 UE5 能力，独立打通二维制图、三维建模到实时可视化渲染输出。',
            en: 'Expert in SketchUp, fluent in AutoCAD, Blender, Twinmotion and capable in UE5 — from 2D drafting to 3D modelling to real-time visualisation.'
          }
        },
        {
          title: { zh: '平面 + 影视后期跨媒介', en: 'Graphic × motion, cross-media' },
          desc: {
            zh: '精通 Photoshop 与剪映，具备 Illustrator 及 Premiere Pro 实战能力，独立承担主视觉海报、延展物料及动态宣传视频的一体化输出。',
            en: 'Expert in Photoshop and CapCut, practised in Illustrator and Premiere Pro — key visuals, collateral and promo videos as one package.'
          }
        },
        {
          title: { zh: '设计到活动落地闭环', en: 'From design to the live event' },
          desc: {
            zh: '兼具多场大型明星主题歌迷会的现场物料设计与活动执行经验，熟悉从视觉定稿、物料印制到线下落地的全流程协作。',
            en: 'On-site collateral design and event execution for multiple large artist fan events — from final artwork and printing to on-site delivery.'
          }
        }
      ]
    },

    skills: {
      categories: [
        {
          id: '3d',
          name: { zh: '三维与实时渲染', en: '3D & Real-time' },
          sub: '3D & Real-time',
          desc: { zh: '二维制图 → 三维建模 → 实时可视化。', en: 'Drafting → modelling → real-time viz.' },
          items: [
            { name: 'SketchUp', level: 92, label: { zh: '精通', en: 'Expert' } },
            { name: 'AutoCAD', level: 78, label: { zh: '熟练', en: 'Fluent' } },
            { name: 'Blender', level: 78, label: { zh: '熟练', en: 'Fluent' } },
            { name: 'Twinmotion', level: 76, label: { zh: '熟练', en: 'Fluent' } },
            { name: 'UE5', level: 62, label: { zh: '良好', en: 'Good' } }
          ]
        },
        {
          id: 'ai',
          name: { zh: 'AI 辅助设计', en: 'AI Workflow' },
          sub: 'AI Workflow',
          desc: { zh: '生成式 AI 融入建模、出图与后期，高速迭代。', en: 'Generative AI across modelling, imagery and post.' },
          items: [
            { name: 'Tripo', level: 80, label: { zh: '实战', en: 'Hands-on' } },
            { name: 'Codex', level: 74, label: { zh: '实战', en: 'Hands-on' } },
            { name: 'Antigravity', level: 80, label: { zh: '实战', en: 'Hands-on' } },
            { name: { zh: 'AI 出图', en: 'AI Imaging' }, level: 76, label: { zh: '实战', en: 'Hands-on' } }
          ]
        },
        {
          id: 'graphic',
          name: { zh: '平面视觉', en: 'Graphic Design' },
          sub: 'Graphic Design',
          desc: { zh: '主视觉海报、应援与延展物料，熟悉印制规范。', en: 'Key visuals & collateral, print-ready.' },
          items: [
            { name: 'Photoshop', level: 92, label: { zh: '精通', en: 'Expert' } },
            { name: 'Illustrator', level: 62, label: { zh: '良好', en: 'Good' } }
          ]
        },
        {
          id: 'video',
          name: { zh: '剪辑与后期', en: 'Video Editing' },
          sub: 'Video Editing',
          desc: { zh: '节奏把控、字幕包装、音画同步与多平台交付。', en: 'Pacing, captions, sync and multi-platform delivery.' },
          items: [
            { name: { zh: '剪映', en: 'CapCut' }, level: 90, label: { zh: '精通', en: 'Expert' } },
            { name: 'Premiere Pro', level: 70, label: { zh: '实战', en: 'Hands-on' } }
          ]
        }
      ]
    },

    experience: [
      {
        type: 'edu',
        tag: { zh: '教育', en: 'Education' },
        period: '2024.09 — 2028.06',
        org: { zh: '南京航空航天大学', en: 'Nanjing Univ. of Aeronautics & Astronautics' },
        role: { zh: '戏剧影视美术设计（本科）· 211 / 双一流', en: 'B.A. Theatre, Film & TV Art Design · 211 / Double First-Class' },
        points: [
          {
            title: { zh: '专业方向', en: 'Focus' },
            text: {
              zh: '空间与舞台美术表现、三维建模与实时渲染、视觉传达与平面设计、影视后期制作。',
              en: 'Spatial & stage design, 3D modelling and real-time rendering, visual communication, film post-production.'
            }
          }
        ]
      },
      {
        type: 'work',
        tag: { zh: '实习', en: 'Internship' },
        period: '2026.07 — 2026.08',
        org: { zh: '江苏擎动科技有限公司', en: 'Jiangsu Qingdong Technology' },
        role: { zh: '平面设计 & 后期剪辑实习生', en: 'Graphic Design & Video Editing Intern' },
        points: [
          {
            title: { zh: '平面视觉输出', en: 'Graphics' },
            text: {
              zh: '参与日常宣传海报、品牌视觉及活动物料的排版与精修，结合 PS / AI 及自建 AI 工作流提升出图效率。',
              en: 'Posters, brand visuals and event collateral, using PS / AI plus a self-built AI pipeline to speed up output.'
            }
          },
          {
            title: { zh: '视频后期剪辑', en: 'Video' },
            text: {
              zh: '负责宣传视频与短视频的剪辑、节奏把控、字幕包装及成片交付，高效完成多版本迭代。',
              en: 'Edited promo and short-form videos — pacing, captions and delivery across multiple revisions.'
            }
          }
        ]
      },
      {
        type: 'work',
        tag: { zh: '实践', en: 'Practice' },
        period: { zh: '2026.10 — 至今', en: '2026.10 — Now' },
        org: { zh: '南京盲盒音乐歌迷会系列活动', en: 'Nanjing Blind-Box Music Fan Events' },
        role: { zh: '现场物料设计 & 活动执行', en: 'On-site Collateral Design & Event Ops' },
        points: [
          {
            title: { zh: '大型主题活动', en: 'Scale' },
            text: {
              zh: '深度参与王力宏、汪苏泷、林俊杰、单依纯、张杰等多场知名歌手主题歌迷会的视觉支持与现场执行。',
              en: 'Visual support and on-site execution for fan events themed on Leehom Wang, Silence Wang, JJ Lin, Shan Yichun and Jason Zhang.'
            }
          },
          {
            title: { zh: '现场物料设计', en: 'Collateral' },
            text: {
              zh: '负责主视觉延展、氛围布置、指引标识与应援周边设计，兼顾视觉冲击力与印制落地。',
              en: 'Key-visual extensions, venue dressing, wayfinding and merch — impactful and print-ready.'
            }
          },
          {
            title: { zh: '统筹与执行', en: 'Operations' },
            text: {
              zh: '对接物料制作与进场核对，负责现场动线引导、流程推进与突发协调。',
              en: 'Production liaison, load-in checks, crowd flow, run-of-show and on-the-spot problem solving.'
            }
          }
        ]
      }
    ],

    works: [
      {
        title: { zh: '舞台美术三维方案', en: 'Stage Design in 3D' },
        category: { zh: '舞台 / 三维', en: 'Stage / 3D' },
        year: '2026',
        cover: '',
        hue: 260,
        desc: {
          zh: '【占位】在这里写项目介绍：背景、你的角色、使用的工具与最终成果。替换 cover 字段即可显示真实作品图。',
          en: '[Placeholder] Describe the project: context, your role, tools and outcome. Set the cover field to show a real image.'
        },
        tags: ['SketchUp', 'Blender', 'Twinmotion']
      },
      {
        title: { zh: '歌迷会主视觉延展', en: 'Fan Event Key Visual' },
        category: { zh: '平面 / 物料', en: 'Graphic / Print' },
        year: '2026',
        cover: '',
        hue: 330,
        desc: {
          zh: '【占位】主视觉、指引标识、应援物料的系统化延展。',
          en: '[Placeholder] Key visual, wayfinding and merch as one system.'
        },
        tags: ['Photoshop', 'Illustrator', 'Print']
      },
      {
        title: { zh: '品牌宣传短片', en: 'Brand Promo Film' },
        category: { zh: '视频 / 后期', en: 'Video / Post' },
        year: '2026',
        cover: '',
        hue: 190,
        desc: {
          zh: '【占位】节奏、字幕包装与多平台版本交付。',
          en: '[Placeholder] Pacing, motion captions and multi-platform cuts.'
        },
        tags: ['剪映', 'Premiere Pro']
      },
      {
        title: { zh: 'AI 三维资产工作流', en: 'AI 3D Asset Pipeline' },
        category: { zh: 'AI / 工作流', en: 'AI / Workflow' },
        year: '2026',
        cover: '',
        hue: 40,
        desc: {
          zh: '【占位】Tripo + Codex + Antigravity 串联的三维资产生成与建模提效流程。',
          en: '[Placeholder] A Tripo + Codex + Antigravity pipeline for faster 3D asset creation.'
        },
        tags: ['Tripo', 'Codex', 'Antigravity']
      }
    ],

    traits: {
      keywords: {
        zh: ['思维活跃', '创造力强', '性格开朗', '谈吐大方', '抗压执行', '跨团队协作', 'AI 敏感度', '科班审美'],
        en: ['Curious', 'Creative', 'Outgoing', 'Articulate', 'Resilient', 'Collaborative', 'AI-native', 'Trained eye']
      },
      items: [
        {
          title: { zh: '思维活跃，创造力强', en: 'Curious & creative' },
          desc: {
            zh: '兼具科班艺术审美与前沿技术敏感度，主动探索 Tripo、Codex、Antigravity 等 AI 工具链与传统三维 / 平面软件的融合，擅长以新思路突破制作瓶颈。',
            en: 'A trained artistic eye with a nose for new tech — fusing AI toolchains with traditional 3D and graphic software to break production bottlenecks.'
          }
        },
        {
          title: { zh: '性格开朗，谈吐大方', en: 'Outgoing & articulate' },
          desc: {
            zh: '沟通表达与跨团队协作能力出色；既能沉心打磨建模与精修，也能走进大型活动一线从容对接各方、统筹落地。',
            en: 'Strong communicator and collaborator — equally at home polishing renders or coordinating stakeholders on the floor of a large event.'
          }
        }
      ]
    },

    contact: {
      heading: { zh: ['一起做点', '了不起的东西'], en: ["Let's build", 'something bold'] },
      sub: { zh: '期待与你合作与交流。', en: 'Looking forward to working together.' }
    }
  }
};

window.RESUME_DATA = window.RESUME_PROFILES[window.RESUME_DEFAULT_ROLE];
