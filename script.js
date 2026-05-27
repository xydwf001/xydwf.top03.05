const API_ENDPOINT = 'http://8.134.32.144:3000/submit';

const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menuToggle');
const langToggle = document.getElementById('langToggle');
const brandSignature = document.getElementById('brandSignature');
const themeSelect = document.getElementById('themeSelect');

const navLinks = document.querySelectorAll('.nav a');
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');
const messageInput = document.getElementById('message');
const messageCount = document.getElementById('messageCount');

const i18n = {
  zh: {
    brandSub: '摄影作品合集',
    navHome: '首页',
    navAbout: '关于',
    navWorks: '作品',
    navServices: '服务',
    navContact: '联系',
    themeLabel: '主题',
    themeLight: '浅色',
    themeDark: '深色',
    themePink: '粉色',
    themeBlue: '蓝色',
    themeSystem: '系统',

    eyebrow: '个人摄影网站',
    heroTitle: '以不一样的视角，记录光影与情绪。',
    heroDesc: '这是一个属于星约的晚风的个人摄影作品集展示站点，包含人像、风光、街拍与商业摄影作品。欢迎您的到来',
    viewWorks: '查看作品',
    contactMe: '联系我',
    statProjects: '精选作品',
    statYears: '年拍摄经验',
    statCities: '座城市灵感',
    heroCard1Tag: '城市影像',
    heroCard1Title: 'Urban Silence',
    aboutEyebrow: 'About',
    aboutTitle: '摄影不只是记录，更是讲述。',
    aboutText1: '我专注于通过自然光线、留白构图和克制的色彩表达，捕捉人物、空间与城市的细微情绪。',
    aboutText2: '我擅长在真实场景中快速观察光线、构图与人物状态，用克制的画面语言提炼情绪，让作品在自然、清爽的视觉中保留故事感。',
    worksEyebrow: 'Portfolio',
    worksTitle: '精选摄影作品',
    worksIntro: '以下为部分示例图片',
    filterAll: '全部',
    filterPortrait: '人像',
    filterTravel: '旅行',
    filterStreet: '街拍',
    filterCommercial: '商业',
    preview: '查看详情',
    previewEyebrow: '作品预览',
    servicesEyebrow: 'Services',
    servicesTitle: '可提供的拍摄服务',
    service1Title: '人像拍摄',
    service1Desc: '个人写真、情侣写真、职业形象照，风格干净自然。',
    service2Title: '旅行记录',
    service2Desc: '城市漫游、旅拍跟拍、目的地内容拍摄。',
    service3Title: '商业视觉',
    service3Desc: '品牌物料、产品视觉、社交媒体内容拍摄。',
    contactEyebrow: 'Contact',
    contactTitle: '欢迎合作与约拍',
    contactDesc: '你可以通过以下方式联系我，沟通档期、合作方向与拍摄需求。',
    contactEmail: '邮箱',
    contactPhone: '电话(暂不对外开放)',
    contactSocial: '社交平台',
    contactAddress: '所在城市',
    contactCity: '中国 · 可接受外地拍摄',
    messageEyebrow: 'Message',
    messageTitle: '给我留言',
    messageDesc: '填写后会发送到我的邮箱，我会尽快查看并回复。',
    labelFirstName: '你的昵称 *',
    labelLastName: '你的姓名（选填）',
    labelEmail: '邮箱（选填）',
    labelMessage: '可以在这里留言 *',
    placeholderFirstName: '请输入你的昵称',
    placeholderLastName: '请输入你的姓名',
    placeholderEmail: '请输入你的邮箱',
    placeholderMessage: '请输入你的留言',
    submit: '提交留言',
    privacyNote: '提交即表示你同意我通过你填写的联系方式回复你的留言。',
    filingLabel: 'ICP备案号',
    footerRights: 'All rights reserved.',
    sending: '正在发送留言…',
    success: '留言提交成功！我会尽快回复你。',
    fail: '提交失败，请稍后重试。',
    network: '网络异常，请检查连接后再试。',
    invalidEmail: '邮箱格式不正确',
    requiredFirstName: '请填写昵称',
    requiredMessage: '请填写留言内容',
    messageTooLong: '留言内容不能超过 1000 个字符',
    duplicate: '请不要重复提交，正在发送中。'
  },
  en: {
    brandSub: 'Photography Portfolio',
    navHome: 'Home',
    navAbout: 'About',
    navWorks: 'Works',
    navServices: 'Services',
    navContact: 'Contact',
    themeLabel: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themePink: 'Pink',
    themeBlue: 'Blue',
    themeSystem: 'System',

    eyebrow: 'Personal photography website',
    heroTitle: 'Record light, shadow and emotion from a unique perspective.',
    heroDesc: 'Welcome to my personal photography portfolio. Here you will find portraits, landscapes, street shots and commercial photography.',
    viewWorks: 'View Works',
    contactMe: 'Contact Me',
    statProjects: 'Selected Works',
    statYears: 'Years Experience',
    statCities: 'Cities of Inspiration',
    heroCard1Tag: 'Urban Series',
    heroCard1Title: 'Urban Silence',
    aboutEyebrow: 'About',
    aboutTitle: 'Photography is not only about documenting, but also storytelling.',
    aboutText1: 'I focus on natural light, clean composition, and restrained colors to capture subtle emotions in people, spaces, and cities.',
    aboutText2: 'I am good at quickly observing the light, composition and character state in real scenes, refining emotions with restrained picture language, and keeping the story sense in natural and refreshing vision.',
    worksEyebrow: 'Portfolio',
    worksTitle: 'Selected Photography Works',
    worksIntro: 'Below are some sample images.',
    filterAll: 'All',
    filterPortrait: 'Portrait',
    filterTravel: 'Travel',
    filterStreet: 'Street',
    filterCommercial: 'Commercial',
    preview: 'View Details',
    previewEyebrow: 'Preview',
    servicesEyebrow: 'Services',
    servicesTitle: 'Photography Services',
    service1Title: 'Portrait Sessions',
    service1Desc: 'Personal portraits, couple sessions, and professional image shoots with a clean and natural style.',
    service2Title: 'Travel Stories',
    service2Desc: 'City walks, destination shoots, and visual storytelling for journeys.',
    service3Title: 'Commercial Visuals',
    service3Desc: 'Brand assets, product visuals, and social media photography content.',
    contactEyebrow: 'Contact',
    contactTitle: 'Available for commissions and collaborations',
    contactDesc: 'Feel free to reach out to discuss bookings, collaboration ideas, or your next photography project.',
    contactEmail: 'Email',
    contactPhone: 'Phone(Not to be released to the public yet)',
    contactSocial: 'Social',
    contactAddress: 'Location',
    contactCity: 'China · Available for travel',
    messageEyebrow: 'Message',
    messageTitle: 'Send a message',
    messageDesc: 'Once filled out, it will be sent to my email address, and I will check and reply as soon as possible.',
    labelFirstName: 'Nickname *',
    labelLastName: 'Your name (optional)',
    labelEmail: 'Email (optional)',
    labelMessage: 'Message *',
    placeholderFirstName: 'Enter your nickname',
    placeholderLastName: 'Enter your name',
    placeholderEmail: 'Enter your email',
    placeholderMessage: 'Write your message here',
    submit: 'Send Message',
    privacyNote: 'By submitting, you agree that I may use your contact details to reply to your message.',
    filingLabel: 'ICP Filing',
    footerRights: 'All rights reserved.',
    sending: 'Sending your message…',
    success: 'Your message has been sent successfully. I will reply soon.',
    fail: 'Submission failed. Please try again later.',
    network: 'Network error. Please check your connection and try again.',
    invalidEmail: 'Please enter a valid email address',
    requiredFirstName: 'Please enter your nickname',
    requiredMessage: 'Please enter your message',
    messageTooLong: 'Message must be under 1000 characters',
    duplicate: 'Please wait, your message is already being sent.'
  }
};

let currentLang = 'zh';
let isSubmitting = false;
let worksApp = null;

const THEME_STORAGE_KEY = 'xydwf-theme';
const themeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
let currentTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'system';

function getResolvedTheme(theme) {
  if (theme === 'system') {
    return themeMediaQuery.matches ? 'dark' : 'light';
  }

  if (theme === 'dark') {
    return 'dark';
  }

  if (theme === 'pink') {
    return 'pink';
  }

  if (theme === 'blue') {
    return 'blue';
  }

  return 'light';
}

function applyTheme(theme = currentTheme) {
  const validThemes = ['light', 'dark', 'pink', 'blue', 'system'];
  currentTheme = validThemes.includes(theme) ? theme : 'system';

  const resolvedTheme = getResolvedTheme(currentTheme);

  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.dataset.themeMode = currentTheme;

  if (brandSignature) {
    brandSignature.src = resolvedTheme === 'dark'
      ? './images/xydwf_2_2.png'
      : './images/xydwf_2_1.png';
  }

  if (themeSelect) {
    themeSelect.value = currentTheme;
  }

  localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
}

function t(key) {
  return i18n[currentLang][key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (i18n[currentLang][key]) {
      el.textContent = i18n[currentLang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (i18n[currentLang][key]) {
      el.setAttribute('placeholder', i18n[currentLang][key]);
    }
  });

  if (langToggle) {
    langToggle.textContent = currentLang === 'zh' ? 'EN' : '中';
  }

  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';

  if (worksApp) {
    worksApp.currentLang = currentLang;
  }
}

menuToggle?.addEventListener('click', () => {
  nav?.classList.toggle('open');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => nav?.classList.remove('open'));
});

langToggle?.addEventListener('click', () => {
  currentLang = currentLang === 'zh' ? 'en' : 'zh';
  applyTranslations();
});

themeSelect?.addEventListener('change', () => {
  applyTheme(themeSelect.value);
});

themeMediaQuery.addEventListener?.('change', () => {
  if (currentTheme === 'system') {
    applyTheme('system');
  }
});



function initRevealObserver() {
  const revealItems = document.querySelectorAll('.reveal:not(.in-view)');

  if (!revealItems.length) return;

  if (!('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => {
    const rect = item.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

    if (isVisible) {
      item.classList.add('in-view');
    } else {
      observer.observe(item);
    }
  });
}

window.addEventListener('load', initRevealObserver);




const sections = document.querySelectorAll('main section[id]');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const top = window.scrollY;
    const offset = section.offsetTop - 120;
    const height = section.offsetHeight;

    if (top >= offset && top < offset + height) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

function setStatus(type = '', message = '') {
  if (!formStatus) return;
  formStatus.className = `form-status ${type}`.trim();
  formStatus.textContent = message;
}

function setFieldError(name, message = '') {
  const field = form?.querySelector(`[name="${name}"]`);
  const error = document.getElementById(`error-${name}`);

  if (field) {
    field.classList.toggle('is-invalid', Boolean(message));
  }

  if (error) {
    error.textContent = message;
  }
}

function clearErrors() {
  ['firstname', 'lastname', 'email', 'message'].forEach(name => setFieldError(name, ''));
}

function validateForm(values) {
  let isValid = true;
  clearErrors();

  if (!values.firstname) {
    setFieldError('firstname', t('requiredFirstName'));
    isValid = false;
  }

  if (!values.message) {
    setFieldError('message', t('requiredMessage'));
    isValid = false;
  } else if (values.message.length > 1000) {
    setFieldError('message', t('messageTooLong'));
    isValid = false;
  }

  if (values.email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(values.email)) {
      setFieldError('email', t('invalidEmail'));
      isValid = false;
    }
  }

  return isValid;
}

function updateMessageCount() {
  if (!messageInput || !messageCount) return;
  messageCount.textContent = messageInput.value.length;
}

messageInput?.addEventListener('input', updateMessageCount);
updateMessageCount();

form?.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (isSubmitting) {
    setStatus('warning', t('duplicate'));
    return;
  }

  const values = {
    firstname: form.firstname.value.trim(),
    lastname: form.lastname.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim()
  };

  if (!validateForm(values)) {
    setStatus('error', t('fail'));
    return;
  }

  isSubmitting = true;
  submitBtn.disabled = true;
  submitBtn.textContent = t('sending');
  setStatus('loading', t('sending'));

  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    form.reset();
    updateMessageCount();
    clearErrors();
    setStatus('success', t('success'));
  } catch (error) {
    console.error('Submit failed:', error);
    setStatus(
      'error',
      error instanceof TypeError ? t('network') : t('fail')
    );
  } finally {
    isSubmitting = false;
    submitBtn.disabled = false;
    submitBtn.textContent = t('submit');
  }
});

if (window.Vue && document.getElementById('worksApp')) {
  const { createApp, nextTick } = Vue;

  worksApp = createApp({
    data() {
      return {
        currentLang,
        currentFilter: 'all',
        modalOpen: false,

        activeWork: {
          image: '',
          titleZh: '',
          titleEn: '',
          descZh: '',
          descEn: ''
        },

        filters: [
          {
            value: 'all',
            labelZh: '全部',
            labelEn: 'All'
          },
          {
            value: 'portrait',
            labelZh: '人像',
            labelEn: 'Portrait'
          },
          {
          value: 'landscape',
          labelZh: '风光',
          labelEn: 'Landscape'
          },
          {
            value: 'street',
            labelZh: '街拍',
            labelEn: 'Street'
          },
          {
            value: 'commercial',
            labelZh: '商业',
            labelEn: 'Commercial'
          },
          
        ],














        /*
  ==============================
  作品数据字段说明
  ==============================

  id              作品编号，每个作品必须唯一，不能重复
  category        分类标识，用于筛选功能，不会直接显示在页面上
  categoryLabel   分类显示名称，会显示在作品卡片上，例如 Portrait、Travel
  image           图片路径，对应 images 文件夹里的照片
  titleZh         中文标题
  titleEn         英文标题
  descZh          中文描述
  descEn          英文描述

  ==============================
  常用分类标识说明
  ==============================

  portrait        人像
  travel          旅行
  street          街拍
  commercial      商业
  landscape       风光，
  documentary     纪实，
  city            城市，
  nature          自然，

  注意：
  如果新增分类，需要同时修改 filters 和 works。
  例如 filters 里写 value: 'landscape'，
  那么 works 里的作品也要写 category: 'landscape'，
  这样分类按钮才能正确筛选出对应作品。
*/
        works: [
          {
  id: 1,
  category: 'portrait',
  categoryLabel: 'Portrait',
  image: './images/RX2_01.jpg',
  titleZh: '玻璃后的呼吸',
  titleEn: 'Light Behind the Window',
  descZh: '隔着木窗与玻璃拍摄的人像作品，柔和自然光与窗面反射交织，营造出安静、朦胧而富有故事感的氛围。',
  descEn: 'A portrait captured through a wooden window, where soft natural light and glass reflections create a quiet, dreamy, and narrative atmosphere.'
},
{
  id: 2,
  category: 'portrait',
  categoryLabel: 'Portrait',
  image: './images/RX2_03.jpg',
  titleZh: '北江的红花',
  titleEn: 'Red Flower in the Palm',
  descZh: '一朵红色花朵被轻轻托在掌心，柔和阳光、红色衣裙与浅景深背景交织，营造出温柔、细腻而富有生命力的画面。',
  descEn: 'A red flower is gently held in the palms, where soft sunlight, a red dress, and shallow depth of field create a tender, delicate, and lively image.'
},
{
  id: 3,
  category: 'portrait',
  categoryLabel: 'Portrait',
  image: './images/RX2_02.jpg',
  titleZh: '多彩生命力',
  titleEn: 'Vibrant Vitality Portraits',
  descZh: '雨后的街道上，女孩撑着蓝色透明伞仰望天空，红裙与冷色城市环境形成鲜明对比，画面充满青春与电影感。',
  descEn: 'On a rain-washed street, a girl looks upward beneath a translucent blue umbrella. Her red dress contrasts with the cool urban tones, creating a youthful cinematic mood.'
},
{
  id: 4,
  category: 'landscape',
  categoryLabel: 'landscape',
  image: './images/RX2_04.jpg',
  titleZh: '云层之上',
  titleEn: 'Above the Clouds',
  descZh: '巨大的白色积云在蓝天下翻涌，明亮的光线与厚重的云影形成层次，呈现出开阔、清澈的夏日气息。',
  descEn: 'Massive white clouds rise against a bright blue sky, where sunlight and soft shadows create depth and a clear summer atmosphere.'
},
{
  id: 5,
  category: 'street',
  categoryLabel: 'street',
  image: './images/RX2_05.jpg',
  titleZh: '绿野尽头的旧桥',
  titleEn: 'Old Bridge at the Edge of Green',
  descZh: '一座老旧水泥桥延伸向树林深处，白色小屋、草地与蓝天共同构成安静而怀旧的郊野画面。',
  descEn: 'An old concrete bridge leads into the trees, with a white building, open grassland, and soft blue sky creating a quiet nostalgic countryside scene.'
},
{
  id: 6,
  category: 'landscape',
  categoryLabel: 'Landscape',
  image: './images/RX2_06.jpg',
  titleZh: '云海下的群山',
  titleEn: 'Mountains Beneath the Clouds',
  descZh: '层叠的绿色山脉在云层下延展，远处蓝色群山与山谷光影形成丰富层次，呈现出辽阔、清新而宁静的自然气息。',
  descEn: 'Layers of green mountains stretch beneath the clouds, while distant blue ridges and valley light create rich depth and a vast, fresh, and peaceful natural atmosphere.'
},
{
  id: 7,
  category: 'street',
  categoryLabel: 'street',
  image: './images/RX2_07.jpg',
  titleZh: '圆镜里的夏天',
  titleEn: 'Summer in the Round Mirror',
  descZh: '街角凸面镜映出拍摄者与周围街景，绿叶、老墙与镜中变形的空间让画面充满日常中的趣味与自我凝视。',
  descEn: 'A convex street mirror reflects the photographer and surrounding alley, with leaves, old walls, and distorted space adding playfulness and self-observation to the scene.'
},
{
  id: 8,
  category: 'commercial',
  categoryLabel: 'Commercial',
  image: './images/RX2_08.jpg',
  titleZh: '胶片记忆',
  titleEn: 'Film Nostalgia',
  descZh: '两台 Kodak 一次性相机置于暖黄色灯光下，模糊与阴影让画面带有复古、私密而温柔的记忆感。',
  descEn: 'Two Kodak disposable cameras rest under warm yellow light, with blur and shadow giving the image a retro, intimate, and nostalgic feeling.'
},
{
  id: 9,
  category: 'commercial',
  categoryLabel: 'Commercial',
  image: './images/RX2_09.jpg',
  titleZh: '炫光平板',
  titleEn: 'A Purple Tablet',
  descZh: '紫色光线洒在 OPPO 设备背面，简洁的机身、圆形镜头与暗色背景形成对比，呈现出冷静、未来感与精致的商业氛围。',
  descEn: 'Purple light falls across the back of an OPPO device, where the clean body, circular camera, and dark background create a calm, futuristic, and refined commercial mood.'
}
          
        ]
      };
    },

    computed: {
      filteredWorks() {
        if (this.currentFilter === 'all') {
          return this.works;
        }

        return this.works.filter(work => work.category === this.currentFilter);
      }
    },

    methods: {
      openModal(work) {
        this.activeWork = work;
        this.modalOpen = true;
        document.body.style.overflow = 'hidden';
      },

      closeModal() {
        this.modalOpen = false;
        document.body.style.overflow = '';
      },

      handleEsc(event) {
        if (event.key === 'Escape' && this.modalOpen) {
          this.closeModal();
        }
      }
    },

    mounted() {
      document.addEventListener('keydown', this.handleEsc);
    },

    beforeUnmount() {
      document.removeEventListener('keydown', this.handleEsc);
      document.body.style.overflow = '';
    },

   
  }).mount('#worksApp');
}

applyTheme(currentTheme);
applyTranslations();