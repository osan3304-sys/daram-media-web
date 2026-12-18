/* ==========================================================================
   DARAM MEDIA — Motion & Interaction Engine
   1. escape.cafe Character-Scatter (.js-anim-big-title), Line Reveal, Hero Pin+Scale & Photo Parallax
   2. VINYL X Difference Cursor, 13-Card Parallax, 2-Depth GNB, Overlay Menu & Slide-Over Drawers
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     DATA: DARAM MEDIA SERVICES & CASE STUDIES (요청 → 접근 → 결과)
     ------------------------------------------------------------------------ */
  const SERVICES_DATA = {
    web: {
      badge: "01 · SERVICE / WEB DESIGN & BUILD",
      title: "웹 디자인·구축",
      lead: "필요한 정보를 쉽게 찾고 문의로 자연스럽게 이어지는 반응형 웹사이트를 기획부터 디자인, 구현, 운영 인계까지 한 흐름으로 제작합니다.",
      image: "assets/studio-hero.jpg",
      target: [
        "신뢰감 있게 조직과 사업을 소개하고 싶은 대학·공공기관·기업",
        "오래된 홈페이지를 모바일 환경과 최신 브랜드 기준에 맞춰 전면 리뉴얼하려는 팀",
        "복잡한 메뉴를 정리하고 프로젝트 문의·신청 전환율을 높이고 싶은 브랜드"
      ],
      works: [
        "방문자 탐색 시나리오 기반 사이트맵 및 투뎁스(2-Depth) GNB 정보 구조 설계",
        "브랜드 톤앤매너에 맞춘 PC·모바일 반응형 UI/UX 디자인 (3일 내 첫 화면 방향 공유)",
        "표준 웹 퍼블리싱·프론트엔드 구현, 기본 SEO 세팅 및 실기기 전수 검수",
        "공개 후 담당자가 직접 텍스트·이미지를 관리할 수 있는 운영 가이드 인계"
      ],
      deliverables: "기획안·사이트맵 / Figma UI 시안 / 반응형 웹사이트 / 도메인·SEO 연결 / 운영 매뉴얼"
    },
    content: {
      badge: "02 · SERVICE / BRAND CONTENT",
      title: "브랜드 콘텐츠",
      lead: "웹사이트에 정리한 브랜드의 이야기를 영상, 숏폼, SNS 그래픽으로 일관되게 확장해 고객이 보고 기억하는 콘텐츠를 만듭니다.",
      image: "assets/work-osan.jpg",
      target: [
        "홈페이지 오픈 이후 SNS와 유튜브·릴스로 브랜드 접점을 넓히고 싶은 팀",
        "제품·서비스의 강점을 짧은 시간 안에 직관적인 시각 콘텐츠로 보여주고 싶은 기업"
      ],
      works: [
        "브랜드 핵심 메시지 추출 및 채널별 콘텐츠 시리즈 기획",
        "홍보 영상, 인터뷰, 숏폼(Reels/Shorts) 촬영·편집 및 모션그래픽 제작",
        "인스타그램·블로그·뉴스레터용 브랜드 그래픽 템플릿 구축"
      ],
      deliverables: "콘텐츠 기획안 / 마스터 홍보 영상 & 숏폼 패키지 / SNS 비주얼 에셋 & 템플릿"
    },
    campaign: {
      badge: "03 · SERVICE / DIGITAL CAMPAIGN",
      title: "디지털 캠페인",
      lead: "닿아야 할 사람에게 브랜드의 이야기가 정확히 도달하도록 전환형 랜딩 페이지와 캠페인 소재, 광고 운영 동선을 통합 설계합니다.",
      image: "assets/work-smbexel.jpg",
      target: [
        "행사 참가자 모집, 신규 서비스 런칭, 입시·교육생 모집 등 명확한 전환 목표가 있는 조직",
        "광고 유입부터 랜딩 페이지 설득, 문의 접수까지 끊김 없는 흐름이 필요한 브랜드"
      ],
      works: [
        "캠페인 핵심 타깃 및 설득 메시지·오퍼 구조 설계",
        "고전환 캠페인 전용 랜딩 페이지 디자인·구축 및 문의 폼 연동",
        "메타·구글·국내 매체용 배너/영상 광고 소재 제작 및 성과 리포팅"
      ],
      deliverables: "캠페인 전략서 / 전환형 랜딩 페이지 / 매체별 광고 소재 세트 / 성과 요약 리포트"
    },
    ai: {
      badge: "04 · SERVICE / AI CONTENT TRAINING",
      title: "AI 실무 교육",
      lead: "직접 만들며 배우는 실무형 AI 콘텐츠 제작 교육입니다. 생성형 AI로 이미지·영상을 제작하고 브랜드 품질 기준에 맞춰 검수하는 법을 다룹니다.",
      image: "assets/work-ai.svg?v=20261212-03",
      target: [
        "홍보·마케팅·디자인 실무진의 AI 콘텐츠 제작 역량을 빠르게 끌어올리고 싶은 기업·기관",
        "학생들이 현업 수준의 생성형 비주얼·영상 워크플로우를 실습하길 원하는 대학 학과"
      ],
      works: [
        "조직의 실제 업무 과제에 맞춘 커스텀 AI 실습 커리큘럼 설계",
        "프롬프트 설계부터 레퍼런스 일관성 유지, 이미지·영상 생성 및 편집 실습",
        "AI 결과물을 그대로 쓰지 않고 사람이 브랜드 기준으로 다듬고 검수하는 실무 가이드"
      ],
      deliverables: "맞춤형 강의안·프롬프트북 / 참가자별 실습 산출물(이미지·영상) / 사내 AI 활용 체크리스트"
    }
  };

  const CASES_DATA = {
    osan: {
      badge: "CASE 01 · 교육 · 웹 리뉴얼 (/work/osan-dcd)",
      title: "오산대학교 디지털콘텐츠디자인과",
      lead: "학과와 전공을 처음 접하는 수험생과 학부모가 커리큘럼, 학생 작업, 입학 정보를 한 흐름으로 살펴볼 수 있도록 전면 리뉴얼한 학과 공식 웹사이트입니다.",
      image: "assets/work-osan.jpg",
      request: "기존 학과 사이트의 분산된 공지와 텍스트 위주 구성에서 벗어나, 디지털 디자인 학과다운 시각적 완성도와 모바일 탐색 편의성을 동시에 확보해야 했습니다.",
      approach: "입시생이 가장 궁금해하는 '전공 트랙 → 실제 학생 작품 → 졸업 후 진로 → 입학 안내' 순으로 투뎁스 탐색과 모바일 첫 화면을 재설계했습니다.",
      result: "큰 작품 이미지와 명확한 타이포그래피 위계를 적용해 학과 정체성을 선명하게 전달하고, 학과 사무실이 직접 작품과 공지를 업데이트할 수 있는 구조로 인계했습니다.",
      focus: ["학과와 전공 트랙 탐색 구조", "학생 포트폴리오 아카이브 갤러리", "모바일 입시·상담 바로가기 동선"]
    },
    smbexel: {
      badge: "CASE 02 · 기업 · 웹 리뉴얼 (/work/sm-bexel)",
      title: "SM 벡셀 (SM BEXEL) 공식 웹사이트",
      lead: "기업 개요에서 배터리·모빌리티 사업 영역과 제품 기술 정보로 막힘없이 이어지도록 B2B 탐색 경험을 정립한 기업 웹사이트 리뉴얼 사례입니다.",
      image: "assets/work-smbexel.jpg",
      request: "다양한 배터리·자동차 부품 사업 라인업을 국내외 바이어와 파트너가 한눈에 이해하고 기술 문의로 연결할 수 있는 신뢰감 있는 기업 사이트가 필요했습니다.",
      approach: "복잡한 제품군을 산업·용도 기준의 투뎁스 메뉴로 구조화하고, 다크 메탈릭 톤의 대형 제품 비주얼과 핵심 스펙 표를 결합해 기술 경쟁력을 부각했습니다.",
      result: "PC와 모바일 어디서나 사업부별 핵심 역량과 카탈로그, B2B 제휴 문의로 2클릭 이내에 도달하는 직관적인 기업 디지털 플래그십을 구축했습니다.",
      focus: ["B2B 사업 영역 및 기술 소개 위계", "제품군별 스펙·카탈로그 탐색 UX", "글로벌·국내 파트너 문의 동선"]
    },
    ccs: {
      badge: "CASE 03 · 행사 · 웹 구축 (/work/shepherd-ccs-summit-2024)",
      title: "Shepherd CCS Summit 2024",
      lead: "글로벌 탄소포집·저장(CCS) 서밋의 행사 취지, 주요 연사 및 세션 프로그램, 현장 참가 안내를 한 흐름에 담은 국제 행사 공식 웹사이트입니다.",
      image: "assets/work-ccs.svg?v=20261212-03",
      request: "국내외 에너지·산업계 참가자들에게 행사의 권위와 핵심 일정을 명확히 전달하고, 현장에서도 모바일로 타임테이블을 즉시 확인할 수 있어야 했습니다.",
      approach: "강렬한 타이포그래피 포스터 스타일의 첫 화면 아래 행사 개요 → 세션 타임테이블 → 연사 소개 → 오시는 길·참가 등록을 단일 몰입 흐름으로 배치했습니다.",
      result: "빠른 일정 내 안정적인 다국어·반응형 웹 구축을 완료하여 사전 참가 안내부터 행사 당일 모바일 현장 가이드 역할까지 성공적으로 수행했습니다.",
      focus: ["국제 서밋 키비주얼 & 타이포그래피", "모바일 친화적 세션 타임테이블", "참가 등록 및 행사장 안내 동선"]
    },
    aiworkshop: {
      badge: "CASE 04 · AI 교육 · 실습 프로그램",
      title: "생성형 AI 비주얼·영상 제작 실무 교육",
      lead: "대학 학과 및 기관 홍보 담당자들이 직접 생성형 AI로 브랜드 이미지와 숏폼 영상을 기획·제작·검수하는 실습형 워크숍 프로그램입니다.",
      image: "assets/work-ai.svg?v=20261212-03",
      request: "단순 툴 기능 소개가 아니라, 실제 홍보·디자인 실무에 즉시 투입 가능한 고품질 비주얼 생성과 일관성 제어 노하우가 필요했습니다.",
      approach: "다람미디어의 '사람 방향 결정 × AI 속도 × 사람 책임 검수' 3원칙을 바탕으로 기획→이미지 생성→영상화→편집 완주형 실습으로 구성했습니다.",
      result: "참가자 전원이 자체 브랜드 포스터와 숏폼 영상을 직접 완성하고, 조직 내 AI 콘텐츠 활용 가이드라인을 수립했습니다.",
      focus: ["실무 과제 기반 프롬프트 엔지니어링", "브랜드 톤앤매너 일관성 제어", "저작권·품질 검수 체크리스트"]
    },
    brandcampaign: {
      badge: "CASE 05 · 콘텐츠 · 디지털 캠페인",
      title: "브랜드 런칭 웹 & 숏폼 통합 캠페인",
      lead: "웹사이트 리뉴얼과 동시에 숏폼 영상 시리즈 및 전환형 캠페인 랜딩을 연동해 초기 인지도와 상담 전환을 함께 끌어올린 프로젝트입니다.",
      image: "assets/studio-hero.jpg",
      request: "웹사이트만 단독으로 오픈할 때 발생하는 초기 유입 부족을 해결하고, SNS 콘텐츠와 홈페이지 문의 전환을 하나로 묶어야 했습니다.",
      approach: "웹사이트의 핵심 카피와 비주얼 모티프를 15초·30초 숏폼 시리즈로 변주하고, 유입 고객 전용 캠페인 랜딩 페이지를 구축했습니다.",
      result: "일관된 브랜드 인상과 명확한 CTA 배치로 캠페인 기간 동안 유의미한 프로젝트 상담 전환 흐름을 확보했습니다.",
      focus: ["웹·SNS 원소스 멀티유즈 설계", "숏폼 후킹 및 브랜드 스토리텔링", "간결한 1분 문의 전환 폼 UX"]
    },
    edupack: {
      badge: "CASE 06 · 교육 · UI/UX 설계",
      title: "교육기관 입시·홍보 모바일 퍼스트 리뉴얼",
      lead: "수험생의 85% 이상이 접속하는 모바일 환경을 최우선으로 고려해 첫 화면 가독성과 입학 상담 접근성을 혁신한 교육 웹 프로젝트입니다.",
      image: "assets/work-osan.jpg",
      request: "PC 기준으로만 제작되어 모바일에서 글씨가 깨지고 입학 요강을 찾기 어려웠던 기존 교육기관 사이트의 이탈률을 낮춰야 했습니다.",
      approach: "390px 모바일 화면 기준으로 큰 타이포그래피와 카드형 전공 요약을 우선 설계한 뒤 1440px 데스크톱 와이드 레이아웃으로 확장했습니다.",
      result: "모바일 체류 시간과 입학 안내 페이지 도달 동선이 대폭 개선되었으며 학사 일정에 맞춘 신속한 배너·공지 운영이 가능해졌습니다.",
      focus: ["모바일 390px 퍼스트 타이포 스케일", "2뎁스 직관적 학사·입시 메뉴", "상단·하단 상시 상담 경로 배치"]
    }
  };

  /* ------------------------------------------------------------------------
     1. GSAP + SCROLLTRIGGER + SPLITTING.JS CHARACTER-SCATTER ENGINE
     ------------------------------------------------------------------------ */
  function initCharacterScatter() {
    const hasGSAP = typeof window.gsap !== "undefined";
    const hasST = typeof window.ScrollTrigger !== "undefined";
    const hasSplitting = typeof window.Splitting === "function";
    if (hasGSAP && hasST) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    const bigTitles = document.querySelectorAll(".js-anim-big-title");

    bigTitles.forEach((titleEl) => {
      if (titleEl.dataset.splitDone === "1") return;
      titleEl.dataset.splitDone = "1";

      // Calm editorial line-by-line fade-up motion for the main Hero & Subpage Hero headlines
      if (
        titleEl.classList.contains("escape-hero__tagline") ||
        titleEl.classList.contains("about-hero__tagline-top")
      ) {
        const lines = Array.from(titleEl.children);
        const ctaSlot = document.getElementById("heroPinSlot");
        if (hasGSAP && lines.length > 0) {
          window.gsap.fromTo(
            lines,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.65,
              ease: "power2.out",
              stagger: 0.2,
              delay: 0.2
            }
          );
          if (ctaSlot) {
            window.gsap.fromTo(
              ctaSlot,
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.4,
                ease: "power2.out",
                delay: 0.9
              }
            );
          }
        }
        return;
      }

      let allChars = [];

      if (hasSplitting) {
        // Use real Splitting.js to split words & characters
        const results = window.Splitting({ target: titleEl, by: "chars" });
        results.forEach((res) => {
          if (res && Array.isArray(res.chars)) {
            allChars.push(...res.chars);
          }
        });
        // Preserve clean word spacing on whitespace nodes
        titleEl.querySelectorAll(".whitespace").forEach((ws) => {
          ws.style.display = "inline-block";
          ws.style.width = "0.22em";
        });
      } else {
        // Fallback splitter if CDN is offline
        const lineDivs = titleEl.children.length > 0 ? Array.from(titleEl.children) : [titleEl];
        lineDivs.forEach((lineNode) => {
          const rawText = lineNode.textContent || "";
          const words = rawText.trim().split(/\s+/);
          lineNode.innerHTML = "";
          words.forEach((wordStr, wIdx) => {
            const wordSpan = document.createElement("span");
            wordSpan.className = "word";
            wordSpan.dataset.word = wordStr;
            Array.from(wordStr).forEach((ch) => {
              const charSpan = document.createElement("span");
              charSpan.className = "char";
              charSpan.textContent = ch;
              wordSpan.appendChild(charSpan);
              allChars.push(charSpan);
            });
            lineNode.appendChild(wordSpan);
            if (wIdx < words.length - 1) {
              const spaceSpan = document.createElement("span");
              spaceSpan.className = "word-space";
              spaceSpan.innerHTML = "&nbsp;";
              lineNode.appendChild(spaceSpan);
            }
          });
        });
      }

      if (hasGSAP && allChars.length > 0) {
        const isCompactViewport = window.innerWidth <= 1080;
        // Clean editorial character assembly (subtle vertical rise on tablet/mobile so display words never look scattered)
        allChars.forEach((charEl, idx) => {
          const wordIdx = Math.floor(idx / 4);
          const initX = isCompactViewport ? 0 : ((idx + wordIdx) % 3 === 0 ? (idx % 2 === 0 ? 34 : -34) : 0);
          const initY = isCompactViewport ? 28 : (initX === 0 ? (wordIdx % 2 === 0 ? -46 : 46) : 0);
          window.gsap.set(charEl, { xPercent: initX, yPercent: initY, opacity: 0 });
        });

        const animateChars = () => {
          window.gsap.to(allChars, {
            xPercent: 0,
            yPercent: 0,
            opacity: 1,
            duration: isCompactViewport ? 0.82 : 1.08,
            ease: "expo.out",
            stagger: isCompactViewport ? { amount: 0.2, from: "start" } : { amount: 0.3, from: "random" }
          });
        };

        if (titleEl.dataset.immediate === "true") {
          window.gsap.delayedCall(0.16, animateChars);
        } else if (hasST) {
          window.ScrollTrigger.create({
            trigger: titleEl,
            start: "top 95%",
            once: true,
            onEnter: animateChars
          });
        } else {
          animateChars();
        }
      } else {
        allChars.forEach((c) => {
          c.style.opacity = "1";
          c.style.transform = "translate3d(0,0,0)";
        });
      }
    });

    // GSAP ScrollTrigger Hero Parallax (Calibrated smoothly across PC, iPad, and Mobile):
    if (hasGSAP && hasST) {
      const vwNow = window.innerWidth;
      const isMobView = vwNow <= 680;
      const isTabView = vwNow > 680 && vwNow <= 1080;
      const isCompactView = vwNow <= 1080;

      const heroSection = document.getElementById("heroSection");
      const heroImg = document.getElementById("heroParallaxImg");
      const heroTitle = document.querySelector(".escape-hero__left-stack, .about-hero__tagline-top");
      const isSubpageHero = heroSection && heroSection.classList.contains("about-hero");

      if (heroSection && heroImg) {
        if (isSubpageHero) {
          const subTravelPx = isCompactView ? 22 : 36;
          window.gsap.fromTo(
            heroImg,
            { y: -subTravelPx },
            {
              y: subTravelPx,
              ease: "none",
              modifiers: {
                y: (v) => `${Math.round(parseFloat(v) || 0)}px`
              },
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom top",
                scrub: true
              }
            }
          );
        } else if (!isMobView) {
          const heroTravelPx = Math.round(window.innerHeight * 0.042);
          window.gsap.fromTo(
            heroImg,
            { y: -heroTravelPx },
            {
              y: heroTravelPx,
              ease: "none",
              modifiers: {
                y: (v) => `${Math.round(parseFloat(v) || 0)}px`
              },
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom top",
                scrub: true
              }
            }
          );
        }
      }

      if (heroSection && heroTitle) {
        const titleLift = isSubpageHero
          ? (isCompactView ? -3.5 : -6.5)
          : (isMobView ? -4 : isTabView ? -7 : -11);
        window.gsap.to(heroTitle, {
          yPercent: titleLift,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 1.25
          }
        });
      }

      // Hero Lower-Right Korean Statement (.escape-hero__aside):
      // Smooth once-only entrance (never vanishes on scroll-up!) + refined viewport-calibrated glide
      const heroAside = document.querySelector(".escape-hero__aside");
      const heroDescLines = document.querySelectorAll("#heroDescLines .line-inner");

      if (heroAside && heroDescLines.length > 0) {
        const descParent = document.getElementById("heroDescLines");
        if (descParent) descParent.classList.add("is-revealed");

        window.gsap.fromTo(
          heroDescLines,
          { yPercent: 42, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.15,
            ease: "power3.out",
            stagger: 0.16,
            scrollTrigger: {
              trigger: heroAside,
              start: "top 92%",
              once: true
            }
          }
        );

        if (!isMobView) {
          window.gsap.fromTo(
            heroAside,
            { y: isTabView ? 16 : 28 },
            {
              y: isTabView ? -18 : -34,
              ease: "none",
              scrollTrigger: {
                trigger: heroAside,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.35
              }
            }
          );
        }
      }

      // Hero Bottom 3 Service Cards (.escape-hero__push):
      // Smooth once-only staggered rise-in (zero blink-out on scroll-up) + gentle desktop/iPad glide
      const heroPush = document.querySelector(".escape-hero__push");
      const heroPushCards = document.querySelectorAll(".escape-hero__push .escape-block");

      if (heroPush && heroPushCards.length > 0) {
        window.gsap.fromTo(
          heroPushCards,
          { y: isCompactView ? 28 : 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: heroPush,
              start: "top 92%",
              once: true
            }
          }
        );

        if (!isMobView) {
          window.gsap.fromTo(
            heroPush,
            { y: isTabView ? 10 : 14 },
            {
              y: isTabView ? -14 : -24,
              ease: "none",
              scrollTrigger: {
                trigger: heroPush,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.35
              }
            }
          );
        }
      }

      // Manifest Overlapping Parallax:
      // Background HUMAN glides slowly downward while foreground transparent Squirrel glides upward across it
      const manifestStage = document.getElementById("manifestStage");
      const manifestHuman = document.getElementById("manifestHumanWord");
      const manifestSquirrel = document.getElementById("manifestSquirrel");

      if (manifestStage && manifestHuman) {
        window.gsap.fromTo(
          manifestHuman,
          { y: -22 },
          {
            y: 36,
            ease: "none",
            scrollTrigger: {
              trigger: manifestStage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1
            }
          }
        );
      }

      if (manifestStage && manifestSquirrel) {
        const squirrelBody = document.getElementById("manifestSquirrelBody");
        const floorShadow = document.getElementById("manifestFloorShadow");
        const mugShadow = document.getElementById("manifestMugShadow");
        const floatIcons = Array.from(manifestSquirrel.querySelectorAll(".manifest-float-icon"));

        const vw = window.innerWidth;
        const isMobile = vw <= 680;
        const isTablet = vw > 680 && vw <= 1024;
        const scrollAmp = isMobile ? 30 : isTablet ? 44 : 56;
        const breathAmp = isMobile ? 6.5 : 10.5;
        const maxNormRange = scrollAmp + breathAmp;

        // Scroll-driven levitation proxy: smooth wave (down -> high float -> low dip -> high lift)
        // so scrolling anywhere across the section visibly lifts and lowers the squirrel relative to its ground shadow
        const scrollProxy = { y: scrollAmp * 0.55 };
        const stTl = window.gsap.timeline({
          scrollTrigger: {
            trigger: manifestSquirrel,
            start: "top 92%",
            end: "bottom 8%",
            scrub: 0.95,
            invalidateOnRefresh: true
          }
        });

        stTl
          .fromTo(
            scrollProxy,
            { y: scrollAmp * 0.6 },
            { y: -scrollAmp * 0.95, ease: "sine.inOut", duration: 0.36 }
          )
          .to(scrollProxy, { y: scrollAmp * 0.52, ease: "sine.inOut", duration: 0.32 })
          .to(scrollProxy, { y: -scrollAmp * 0.85, ease: "sine.inOut", duration: 0.32 });

        // Soft, silk-damped scroll-velocity buoyancy (zero sudden touchpad/iPad jolt)
        let velocityY = 0;
        let prevScrollY = window.scrollY;
        window.addEventListener(
          "scroll",
          () => {
            const dy = window.scrollY - prevScrollY;
            prevScrollY = window.scrollY;
            velocityY = Math.max(-10, Math.min(10, velocityY - dy * 0.06));
          },
          { passive: true }
        );

        // Per-icon smoothed parallax state so each floating tool trails behind the squirrel with distinct depth inertia
        const iconStates = floatIcons.map((el) => ({
          el,
          parallax: parseFloat(el.dataset.parallax || "1.35"),
          lag: parseFloat(el.dataset.lag || "0.11"),
          bobAmp: parseFloat(el.dataset.bobAmp || "8") * (isMobile ? 0.62 : 1),
          bobSpeed: parseFloat(el.dataset.bobSpeed || "2.0"),
          bobPhase: parseFloat(el.dataset.bobPhase || "0"),
          tilt: parseFloat(el.dataset.tilt || "2.5"),
          currentScrollY: scrollProxy.y,
          isMug: el.id === "manifestFloatMug"
        }));

        const t0 = performance.now();

        // Unified 60fps/120fps physics loop: couples Squirrel Y + Idle Breathing <-> Inverse SVG Floor Shadow + 5 Parallax Icons
        window.gsap.ticker.add(() => {
          const elapsed = (performance.now() - t0) / 1000;
          velocityY *= 0.9;
          if (Math.abs(velocityY) < 0.04) velocityY = 0;

          // Option A: Scroll levitation + continuous breathing levitation
          const breathY = Math.sin(elapsed * 1.85) * breathAmp;
          const totalBodyY = scrollProxy.y + velocityY + breathY;

          if (squirrelBody) {
            squirrelBody.style.transform = `translate3d(0, ${totalBodyY.toFixed(2)}px, 0)`;
          }

          // Inverse floor-shadow physics:
          // totalBodyY < 0 (squirrel UP high)   -> hNorm > 0 -> shadow shrinks & fades (0.70x, opacity 0.19)
          // totalBodyY > 0 (squirrel DOWN low)  -> hNorm < 0 -> shadow widens & darkens (1.14x, opacity 0.68)
          if (floorShadow) {
            const hNorm = Math.max(-1, Math.min(1, -totalBodyY / maxNormRange));
            const sX = 0.92 - hNorm * 0.22;
            const sY = 0.93 - hNorm * 0.18;
            const op = 0.44 - hNorm * 0.25;
            floorShadow.style.transform = `translate(-50%, -50%) scale(${sX.toFixed(3)}, ${sY.toFixed(3)})`;
            floorShadow.style.opacity = op.toFixed(3);
          }

          // Multi-depth parallax & organic phase-offset float for the 5 surrounding icons
          for (let i = 0; i < iconStates.length; i++) {
            const st = iconStates[i];
            const targetScrollY = (scrollProxy.y + velocityY * 1.15) * st.parallax;
            st.currentScrollY += (targetScrollY - st.currentScrollY) * st.lag;

            const iconBobY = Math.sin(elapsed * st.bobSpeed + st.bobPhase) * st.bobAmp;
            const iconBobX = Math.cos(elapsed * (st.bobSpeed * 0.72) + st.bobPhase) * (st.bobAmp * 0.28);
            const iconRot = Math.sin(elapsed * (st.bobSpeed * 0.85) + st.bobPhase) * st.tilt;
            const totalIconY = st.currentScrollY + iconBobY;

            st.el.style.transform = `translate3d(${iconBobX.toFixed(2)}px, ${totalIconY.toFixed(2)}px, 0) rotate(${iconRot.toFixed(2)}deg)`;

            if (st.isMug && mugShadow) {
              const mNorm = Math.max(-1, Math.min(1, -totalIconY / (maxNormRange * 1.35)));
              const msX = 0.92 - mNorm * 0.26;
              const mOp = 0.42 - mNorm * 0.24;
              mugShadow.style.transform = `translate(-50%, -50%) scale(${msX.toFixed(3)}, ${msX.toFixed(3)})`;
              mugShadow.style.opacity = mOp.toFixed(3);
            }
          }
        });
      }

      // Bottom Row 3: 2-Plane Opposite Scroll Parallax (Back 3D WEB DESIGN & AI Letters <-> Front UI Designer Daram + Shadow)
      const crewDiorama = document.getElementById("manifestCrewDiorama");
      const typoBack = document.getElementById("manifest3dTypoBack");
      const designerFront = document.getElementById("manifestDesignerFront");
      const designerShadow = document.getElementById("manifestDesignerShadow");

      if (crewDiorama && typoBack && designerFront) {
        const isMobileRow3 = window.innerWidth <= 680;
        const backAmp = isMobileRow3 ? 16 : 30;
        const frontAmp = isMobileRow3 ? 22 : 42;

        // Smooth entrance reveal on first scroll-in
        window.gsap.fromTo(
          crewDiorama,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: crewDiorama,
              start: "top 94%",
              once: true
            }
          }
        );

        // Plane 1 (Back): Monumental 3D WEB DESIGN & AI letters glide downward gently as user scrolls down
        window.gsap.fromTo(
          typoBack,
          { y: -backAmp },
          {
            y: backAmp,
            ease: "none",
            scrollTrigger: {
              trigger: crewDiorama,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.05
            }
          }
        );

        // Plane 2 (Front): Foreground UI Designer Daram glides upward in counter-parallax + subtle breathing float
        const frontScrollProxy = { y: frontAmp };
        window.gsap.to(frontScrollProxy, {
          y: -frontAmp,
          ease: "none",
          scrollTrigger: {
            trigger: crewDiorama,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.85
          }
        });

        const row3T0 = performance.now();
        const frontBobAmp = isMobileRow3 ? 2.4 : 4.2;

        window.gsap.ticker.add(() => {
          const t = (performance.now() - row3T0) / 1000;
          const bobY = Math.sin(t * 2.05 + 0.9) * frontBobAmp;
          const totalFrontY = frontScrollProxy.y + bobY;
          designerFront.style.transform = `translate3d(0, ${totalFrontY.toFixed(2)}px, 0)`;

          if (designerShadow) {
            const liftNorm = Math.max(-1, Math.min(1, -totalFrontY / (frontAmp + frontBobAmp)));
            const shScale = 0.96 - liftNorm * 0.14;
            const shOp = 0.54 - liftNorm * 0.18;
            designerShadow.style.transform = `translateX(-50%) translate3d(0, ${(frontScrollProxy.y * 0.88).toFixed(2)}px, 0) scale(${shScale.toFixed(3)}, ${shScale.toFixed(3)})`;
            designerShadow.style.opacity = shOp.toFixed(3);
          }
        });
      }

      // 13-Card Dark Collage: Harmonious Multi-Plane Parallax (.p-card) & Natural Planar Hover Elevation (.p-card-inner)
      const pField = document.getElementById("parallaxField");
      const pCards = document.querySelectorAll("#parallaxField .p-card");
      if (pField && pCards.length > 0) {
        const isDesktop = window.innerWidth > 680;
        let isWheelScrolling = false;
        let wheelTimer = null;
        let topCardZ = 20;

        if (isDesktop) {
          window.addEventListener(
            "wheel",
            () => {
              isWheelScrolling = true;
              document.body.classList.add("is-wheel-scrolling");
              if (wheelTimer) clearTimeout(wheelTimer);
              wheelTimer = setTimeout(() => {
                isWheelScrolling = false;
                document.body.classList.remove("is-wheel-scrolling");
              }, 160);
            },
            { passive: true }
          );
        }

        pCards.forEach((card) => {
          const rawSpeed = parseFloat(card.dataset.speed || "-0.14");
          const inner = card.querySelector(".p-card-inner");
          const img = card.querySelector("img:not([src*='.svg'])");

          if (isDesktop) {
            // 1. Balanced Optical Depth-Sorted Scroll Parallax (strictly 0-deg upright alignment, zero card rotation)
            const speedScale = window.innerWidth <= 900 ? 360 : 440;
            const travel = Math.round(rawSpeed * speedScale);
            window.gsap.fromTo(
              card,
              { y: -travel },
              {
                y: travel,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom+=140",
                  end: "bottom top-=140",
                  scrub: 1.1
                }
              }
            );

            // 2. Inner-Frame Window Parallax on Photo Cards
            if (img) {
              window.gsap.fromTo(
                img,
                { yPercent: -7, scale: 1.16 },
                {
                  yPercent: 7,
                  scale: 1.16,
                  ease: "none",
                  scrollTrigger: {
                    trigger: card,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.3
                  }
                }
              );
            }

            // 3. Natural Planar Magnetic Float + Persistent Deck-of-Cards Stacking (zero skew wobble, zero snap-back)
            if (inner) {
              const xTo = window.gsap.quickTo(inner, "x", { duration: 0.55, ease: "power3.out" });
              const yTo = window.gsap.quickTo(inner, "y", { duration: 0.5, ease: "power3.out" });
              const scaleTo = window.gsap.quickTo(inner, "scale", { duration: 0.5, ease: "power3.out" });

              const elevateCard = () => {
                if (card.classList.contains("is-hovered")) return;
                pCards.forEach((other) => {
                  if (other !== card) other.classList.remove("is-hovered");
                });
                topCardZ += 1;
                if (topCardZ > 900) {
                  // Normalize deck z-indices cleanly so it stays below header/modals
                  const sorted = [...pCards].sort(
                    (a, b) => (parseInt(a.style.zIndex || "6", 10) || 6) - (parseInt(b.style.zIndex || "6", 10) || 6)
                  );
                  sorted.forEach((el, i) => {
                    el.style.zIndex = String(10 + i);
                  });
                  topCardZ = 10 + sorted.length + 1;
                }
                card.style.zIndex = String(topCardZ);
                card.classList.add("is-hovered");
                yTo(-10);
                scaleTo(1.018);
              };

              card.addEventListener("mouseenter", () => {
                if (!isWheelScrolling) {
                  elevateCard();
                }
              });

              card.addEventListener("mousemove", (e) => {
                elevateCard();
                const r = inner.getBoundingClientRect();
                if (!r.width || !r.height) return;
                const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
                const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
                inner.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
                inner.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
                xTo((px - 0.5) * 8);
                yTo(-10 + (py - 0.5) * 6);
              });

              card.addEventListener("mouseleave", () => {
                card.classList.remove("is-hovered");
                xTo(0);
                yTo(0);
                scaleTo(1);
              });
            }
          } else if (inner) {
            // Mobile: smooth non-colliding upward scroll parallax glide across staggered cards
            window.gsap.fromTo(
              card,
              { y: 24 },
              {
                y: -24,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.2
                }
              }
            );
          }
        });
      }

      // Gallery Big Typography Clean Upper Header Parallax (stays cleanly ABOVE cards, never overlaps)
      const gallerySection = document.getElementById("about");
      const galleryHeader = gallerySection ? gallerySection.querySelector(".gallery-sticky-center") : null;
      const galleryLines = document.querySelectorAll("#galleryFloatingTypo .typo-line");
      const gallerySubcopy = gallerySection ? gallerySection.querySelector(".gallery-subcopy") : null;

      if (gallerySection && galleryHeader) {
        const isMobile = window.innerWidth <= 680;
        window.gsap.fromTo(
          galleryHeader,
          { y: isMobile ? 16 : 28 },
          {
            y: isMobile ? -18 : -36,
            ease: "none",
            scrollTrigger: {
              trigger: galleryHeader,
              start: "top 90%",
              end: "bottom top",
              scrub: 1.2
            }
          }
        );

        if (galleryLines.length > 0) {
          const xAmp = isMobile ? 10 : 24;
          galleryLines.forEach((line, idx) => {
            const dir = idx % 2 === 0 ? 1 : -1;
            window.gsap.fromTo(
              line,
              { x: -xAmp * dir },
              {
                x: xAmp * dir,
                ease: "none",
                scrollTrigger: {
                  trigger: galleryHeader,
                  start: "top 90%",
                  end: "bottom top",
                  scrub: 1.35
                }
              }
            );
          });
        }

        if (gallerySubcopy) {
          window.gsap.fromTo(
            gallerySubcopy,
            { y: 10 },
            {
              y: -10,
              ease: "none",
              scrollTrigger: {
                trigger: galleryHeader,
                start: "top 90%",
                end: "bottom top",
                scrub: 1.35
              }
            }
          );
        }
      }

      // Manifest Right Column Copy & CTA (.manifest-cta-box): refined, collision-free scroll glide
      const manifestCtaBox = document.querySelector(".manifest-cta-box");
      if (manifestCtaBox && !isMobView) {
        window.gsap.fromTo(
          manifestCtaBox,
          { y: isTabView ? 14 : 24 },
          {
            y: isTabView ? -10 : -16,
            ease: "none",
            scrollTrigger: {
              trigger: manifestCtaBox,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.3
            }
          }
        );
      }

      // Full-Screen Editorial Contact Stage (.contact-editorial-media img) Subtle Scroll Parallax
      const contactEditorialImg = document.querySelector(".contact-editorial-media img");
      const contactBanner = document.querySelector(".contact-section .contact-lime-banner");
      const contactSection = document.getElementById("contact");
      if (contactEditorialImg && contactSection) {
        const stageTravelPx = isMobView ? 16 : 36;
        window.gsap.fromTo(
          contactEditorialImg,
          { y: -stageTravelPx },
          {
            y: stageTravelPx,
            ease: "none",
            modifiers: {
              y: (v) => `${Math.round(parseFloat(v) || 0)}px`
            },
            scrollTrigger: {
              trigger: contactSection,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          }
        );
      } else if (contactBanner && contactSection) {
        const pAmp = isMobView ? 18 : isTabView ? 26 : 42;
        window.gsap.fromTo(
          contactBanner,
          { y: -pAmp },
          {
            y: pAmp * 0.68,
            ease: "none",
            scrollTrigger: {
              trigger: contactSection,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 1.05
            }
          }
        );
      }

      // Refined Unified Editorial Scroll Entrances (Main & Subpages — calm, zero-jitter, once-only)
      const editorialGroups = [
        ".mission-row",
        ".insight-card",
        ".service-detail-card",
        ".sub-work-card",
        ".process-step",
        ".page-push__card"
      ];
      editorialGroups.forEach((sel) => {
        const items = document.querySelectorAll(sel);
        if (!items.length) return;
        items.forEach((el, idx) => {
          window.gsap.fromTo(
            el,
            { y: isMobView ? 20 : 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              delay: Math.min(idx % 3, 2) * 0.08,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                once: true
              }
            }
          );
        });
      });

      // Keep ScrollTrigger geometry 100% locked after fonts/images settle or iPad rotates
      window.addEventListener("load", () => {
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. LINE-BY-LINE & FADE-IN REVEAL OBSERVERS (.js-anim-lines, .js-anim-in)
     ------------------------------------------------------------------------ */
  function initRevealObservers() {
    const targets = document.querySelectorAll(".js-anim-lines, .js-anim-in");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    targets.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     3. SCROLL-LINKED MOTION ENGINE
        - escape.cafe Hero Image Y-Parallax + Pinned Scale(1.3 -> 1.0) Knockout CTA
        - escape.cafe Manifest Center Photo (--yPercent: -1 -> 1)
        - VINYL X 13-Card Multi-Speed Parallax Field
        - Smart Header Dark / Light Surface Detection
     ------------------------------------------------------------------------ */
  function initScrollMotion() {
    const header = document.getElementById("siteHeader");
    const heroSection = document.getElementById("heroSection");
    const heroParallaxImg = document.getElementById("heroParallaxImg");
    const heroBtnPin = document.getElementById("heroBtnPin");
    const manifestFrame = document.querySelector(".js-manifest-parallax");
    const manifestInner = document.getElementById("manifestPhotoInner");
    const parallaxField = document.getElementById("parallaxField");
    const parallaxCards = document.querySelectorAll(".p-card[data-speed]");
    const themedSections = document.querySelectorAll("[data-theme]");

    let ticking = false;

    function updateOnScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      // A. Header Scrolled & Dynamic Surface Theme
      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 36);
        let activeTheme = "dark";
        const probeY = 48;
        themedSections.forEach((sec) => {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom > probeY) {
            activeTheme = sec.dataset.theme || "dark";
          }
        });
        header.classList.toggle("is-light-surface", activeTheme === "light");
        header.classList.toggle("is-dark-surface", activeTheme !== "light");
      }

      // B. Fallback Hero Parallax only when GSAP ScrollTrigger is unavailable
      if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
        if (heroSection && heroParallaxImg) {
          const heroH = heroSection.offsetHeight || vh * 2.2;
          const progress = Math.max(0, Math.min(1, scrollY / heroH));
          const yPct = (progress * 18).toFixed(2);
          heroParallaxImg.style.transform = `translate3d(0, ${yPct}%, 0) scale(1.18)`;
        }

        if (heroBtnPin && vw > 1080) {
          const pinRange = 640;
          const p = Math.max(0, Math.min(1, scrollY / pinRange));
          const scale = (1.3 - 0.3 * p).toFixed(3);
          const offsetY = ((1 - p) * 140).toFixed(1);
          heroBtnPin.style.transform = `translate3d(0, ${offsetY}px, 0) scale(${scale})`;
        } else if (heroBtnPin) {
          heroBtnPin.style.transform = "none";
        }
      }

      // C. escape.cafe Manifest & Subpage About-Intro Inner Photo Parallax (--yPercent: -1 -> 1)
      if (manifestFrame && manifestInner) {
        const rect = manifestFrame.getBoundingClientRect();
        const total = vh + rect.height;
        const passed = vh - rect.top;
        const norm = Math.max(0, Math.min(1, passed / total));
        const yPercent = (norm * 2 - 1).toFixed(3);
        manifestInner.style.setProperty("--yPercent", yPercent);
      }

      document.querySelectorAll(".js-parallax-in").forEach((box) => {
        const inner = box.querySelector(".parallax-img-inner");
        if (!inner) return;
        const rect = box.getBoundingClientRect();
        const total = vh + rect.height;
        const passed = vh - rect.top;
        const norm = Math.max(0, Math.min(1, passed / total));
        inner.style.setProperty("--yPercent", (norm * 2 - 1).toFixed(3));
      });

      // D. VINYL X 13-Card Scattered Parallax Gallery (Fallback only when GSAP ScrollTrigger is offline)
      if (
        (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") &&
        parallaxField &&
        vw > 680
      ) {
        const fieldRect = parallaxField.getBoundingClientRect();
        if (fieldRect.bottom > -200 && fieldRect.top < vh + 200) {
          const centerOffset = (vh * 0.5) - (fieldRect.top + fieldRect.height * 0.5);
          parallaxCards.forEach((card) => {
            const speed = parseFloat(card.dataset.speed || "0") * 0.42;
            const yMove = Math.max(-90, Math.min(90, centerOffset * speed)).toFixed(1);
            card.style.transform = `translate3d(0, ${yMove}px, 0)`;
          });
        }
      }

      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    }, { passive: true });

    window.addEventListener("resize", updateOnScroll);
    updateOnScroll();
  }

  /* ------------------------------------------------------------------------
     4. CUSTOM DIFFERENCE CURSOR + FLOATING PROJECT PREVIEW
     ------------------------------------------------------------------------ */
  function initCursorAndPreview() {
    const cursor = document.getElementById("cursorDot");
    const preview = document.getElementById("projectHoverPreview");
    const previewImg = document.getElementById("projectHoverImg");
    if (!cursor) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;
    let prevX = mouseX;
    let prevY = mouseY;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    function tickCursor() {
      curX += (mouseX - curX) * 0.2;
      curY += (mouseY - curY) * 0.2;
      cursor.style.left = `${curX}px`;
      cursor.style.top = `${curY}px`;

      if (preview && preview.classList.contains("is-visible")) {
        prevX += (mouseX + 190 - prevX) * 0.14;
        prevY += (mouseY - 20 - prevY) * 0.14;
        preview.style.left = `${prevX}px`;
        preview.style.top = `${prevY}px`;
      }
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);

    document.querySelectorAll("[data-cursor], .menu-row").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        const mode = el.dataset.cursor || "larger";
        cursor.classList.toggle("is-larger", mode === "larger");
        cursor.classList.toggle("is-title", mode === "title");
      });
      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-larger", "is-title");
      });
    });

    document.querySelectorAll(".project-row[data-preview]").forEach((row) => {
      row.addEventListener("mouseenter", () => {
        if (window.innerWidth <= 900 || !preview || !previewImg) return;
        previewImg.src = row.dataset.preview;
        preview.classList.add("is-visible");
      });
      row.addEventListener("mouseleave", () => {
        if (preview) preview.classList.remove("is-visible");
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. 2-DEPTH GNB MEGA-MENU & FULL-SCREEN OVERLAY MENU
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const desktopGnb = document.getElementById("desktopGnb");
    const panel = document.getElementById("gnb2DepthPanel");
    const gnbItems = document.querySelectorAll(".gnb-item[data-gnb-col]");
    const gnbCols = document.querySelectorAll(".gnb-col[data-col]");
    const menuToggleBtn = document.getElementById("menuToggleBtn");
    const menuOverlay = document.getElementById("menuOverlay");

    let closeTimer = null;

    function open2Depth(colKey) {
      if (!panel || !header || menuOverlay?.classList.contains("active")) return;
      clearTimeout(closeTimer);
      panel.classList.add("is-open");
      header.classList.add("has-2depth-open");
      gnbItems.forEach((item) => item.classList.toggle("is-active", item.dataset.gnbCol === colKey));
      gnbCols.forEach((col) => col.classList.toggle("is-highlighted", col.dataset.col === colKey));
    }

    function scheduleClose2Depth() {
      closeTimer = setTimeout(() => {
        panel?.classList.remove("is-open");
        header?.classList.remove("has-2depth-open");
        gnbItems.forEach((item) => item.classList.remove("is-active"));
        gnbCols.forEach((col) => col.classList.remove("is-highlighted"));
      }, 140);
    }

    gnbItems.forEach((item) => {
      item.addEventListener("mouseenter", () => open2Depth(item.dataset.gnbCol));
    });
    desktopGnb?.addEventListener("mouseleave", scheduleClose2Depth);
    panel?.addEventListener("mouseenter", () => clearTimeout(closeTimer));
    panel?.addEventListener("mouseleave", scheduleClose2Depth);
    panel?.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        panel.classList.remove("is-open");
        header?.classList.remove("has-2depth-open");
      });
    });

    function toggleOverlay(forceState) {
      if (!menuOverlay || !menuToggleBtn) return;
      const next = typeof forceState === "boolean" ? forceState : !menuOverlay.classList.contains("active");
      panel?.classList.remove("is-open");
      header?.classList.remove("has-2depth-open");
      if (next) {
        window.dispatchEvent(new CustomEvent("daram:lockHeaderLogo"));
      }
      menuOverlay.classList.toggle("active", next);
      menuOverlay.setAttribute("aria-hidden", String(!next));
      menuToggleBtn.classList.toggle("is-open", next);
      menuToggleBtn.setAttribute("aria-expanded", String(next));
      menuToggleBtn.setAttribute("aria-label", next ? "메뉴 닫기" : "메뉴 열기");
      document.body.classList.toggle("no-scroll", next);
    }

    menuToggleBtn?.addEventListener("click", () => toggleOverlay());
    document.querySelectorAll(".js-overlay-link").forEach((link) => {
      link.addEventListener("click", () => toggleOverlay(false));
    });
    document.querySelectorAll(".menu-row").forEach((row) => {
      const mainLink = row.querySelector(".menu-link");
      if (!mainLink) return;
      row.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey) {
          window.open(mainLink.href, "_blank", "noopener");
          return;
        }
        mainLink.click();
      });
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuOverlay?.classList.contains("active")) {
        toggleOverlay(false);
      }
    });

    document.getElementById("scrollTopBtn")?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     6. SELECTED WORKS FILTER TABS
     ------------------------------------------------------------------------ */
  function initProjectFilter() {
    const tabs = document.querySelectorAll(".filter-tab[data-filter]");
    const rows = document.querySelectorAll(".project-row[data-category]");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.dataset.filter;
        tabs.forEach((t) => t.classList.toggle("active", t === tab));
        rows.forEach((row) => {
          const match = filter === "all" || row.dataset.category === filter;
          row.classList.toggle("is-hidden", !match);
        });
        document.querySelectorAll(".sub-work-card[data-category]").forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. RIGHT SLIDE-OVER DRAWER (Services, Case Studies, Project Inquiry)
     ------------------------------------------------------------------------ */
  function initDrawers() {
    const backdrop = document.getElementById("drawerBackdrop");
    const drawer = document.getElementById("slideDrawer");
    const badgeEl = document.getElementById("drawerBadge");
    const bodyEl = document.getElementById("drawerBody");
    const closeBtn = document.getElementById("drawerCloseBtn");

    function openDrawer(badgeText, htmlContent) {
      if (!drawer || !backdrop || !bodyEl || !badgeEl) return;
      badgeEl.textContent = badgeText;
      bodyEl.innerHTML = htmlContent;
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");

      // Re-bind internal inquiry button if present
      bodyEl.querySelectorAll(".js-drawer-to-inquiry").forEach((btn) => {
        btn.addEventListener("click", () => openInquiryDrawer(btn.dataset.preselect || ""));
      });

      const form = bodyEl.querySelector("#daramInquiryForm");
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const name = form.querySelector("[name='clientName']")?.value || "고객";
          bodyEl.innerHTML = `
            <div class="inquiry-thanks">
              <h4>문의가 접수되었습니다.</h4>
              <p style="margin-bottom:20px;color:rgba(255,255,255,0.84);">
                <strong>${name}</strong>님, 남겨주신 프로젝트 기본 정보를 확인했습니다.<br/>
                안상일 대표가 직접 검토 후 남겨주신 이메일로 1영업일 이내에 답변을 드립니다.
              </p>
              <button type="button" class="btn-lime" id="thanksCloseBtn">홈으로 돌아가기 ↗</button>
            </div>
          `;
          bodyEl.querySelector("#thanksCloseBtn")?.addEventListener("click", closeDrawer);
        });
      }
    }

    function closeDrawer() {
      backdrop?.classList.remove("is-open");
      drawer?.classList.remove("is-open");
      drawer?.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
    }

    function openServiceDrawer(serviceId) {
      const s = SERVICES_DATA[serviceId];
      if (!s) return;
      openDrawer(s.badge, `
        <h3>${s.title}</h3>
        <p class="drawer-lead">${s.lead}</p>
        <div class="drawer-hero-img"><img src="${s.image}" alt="${s.title}" /></div>
        <div class="drawer-block">
          <h4>WHO IT'S FOR · 이런 분께 맞습니다</h4>
          <ul class="drawer-list">${s.target.map((i) => `<li>${i}</li>`).join("")}</ul>
        </div>
        <div class="drawer-block">
          <h4>WHAT WE DO · 어떤 일을 하나요?</h4>
          <ul class="drawer-list">${s.works.map((i) => `<li>${i}</li>`).join("")}</ul>
        </div>
        <div class="drawer-block">
          <h4>DELIVERABLES · 받게 되는 결과물</h4>
          <p>${s.deliverables}</p>
        </div>
        <div style="margin-top:28px;">
          <button type="button" class="btn-lime js-drawer-to-inquiry" data-preselect="${s.title}">
            ${s.title} 문의하기 ↗
          </button>
        </div>
      `);
    }

    function openCaseDrawer(caseId) {
      const c = CASES_DATA[caseId];
      if (!c) return;
      openDrawer(c.badge, `
        <h3>${c.title}</h3>
        <p class="drawer-lead">${c.lead}</p>
        <div class="drawer-hero-img"><img src="${c.image}" alt="${c.title}" /></div>
        <div class="drawer-block">
          <h4>01 · REQUEST (요청 과제)</h4>
          <p>${c.request}</p>
        </div>
        <div class="drawer-block">
          <h4>02 · APPROACH (다람미디어의 접근)</h4>
          <p>${c.approach}</p>
        </div>
        <div class="drawer-block">
          <h4>03 · RESULT (결과 및 인계)</h4>
          <p>${c.result}</p>
        </div>
        <div class="drawer-block">
          <h4>DESIGN FOCUS · 웹사이트에서 살펴볼 내용</h4>
          <ul class="drawer-list">${c.focus.map((i) => `<li>${i}</li>`).join("")}</ul>
        </div>
        <div style="margin-top:28px;">
          <button type="button" class="btn-lime js-drawer-to-inquiry" data-preselect="웹 디자인·구축">
            비슷한 프로젝트 문의하기 ↗
          </button>
        </div>
      `);
    }

    function openInquiryDrawer(preselectService = "", prefillEmail = "") {
      const safeEmail = String(prefillEmail || "").replace(/"/g, "&quot;");
      openDrawer("04 · CONTACT / 프로젝트 문의", `
        <h3>프로젝트 문의</h3>
        <p class="drawer-lead">어떤 프로젝트를 준비하고 계신가요? 지금 정해진 내용부터 편하게 알려 주세요. (* 표시 항목은 필수입니다.)</p>
        <form class="inquiry-form" id="daramInquiryForm">
          <div class="form-row-2">
            <div class="form-field">
              <label>이름·담당자 *</label>
              <input type="text" name="clientName" required placeholder="홍길동 팀장" />
            </div>
            <div class="form-field">
              <label>기관·회사명</label>
              <input type="text" name="company" placeholder="다람대학교 / (주)다람" />
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-field">
              <label>이메일 *</label>
              <input type="email" name="email" required value="${safeEmail}" placeholder="name@company.co.kr" />
            </div>
            <div class="form-field">
              <label>필요한 서비스 *</label>
              <select name="service" required>
                <option value="웹 디자인·구축" ${preselectService === "웹 디자인·구축" ? "selected" : ""}>웹 디자인·구축 (신규/리뉴얼)</option>
                <option value="브랜드 콘텐츠" ${preselectService === "브랜드 콘텐츠" ? "selected" : ""}>브랜드 콘텐츠 (영상·숏폼·SNS)</option>
                <option value="디지털 캠페인" ${preselectService === "디지털 캠페인" ? "selected" : ""}>디지털 캠페인 (랜딩·광고 운영)</option>
                <option value="AI 실무 교육" ${preselectService === "AI 실무 교육" ? "selected" : ""}>AI 실무 교육 (생성형 제작 실습)</option>
                <option value="통합 패키지">웹 + 콘텐츠 통합 설계</option>
              </select>
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-field">
              <label>예상 일정</label>
              <input type="text" name="timeline" placeholder="예: 2개월 내 오픈 희망" />
            </div>
            <div class="form-field">
              <label>예산 범위</label>
              <input type="text" name="budget" placeholder="예: 1,000만 ~ 3,000만 원" />
            </div>
          </div>
          <div class="form-field">
            <label>문의 / 요청 내용 *</label>
            <textarea name="message" rows="4" required placeholder="사이트나 콘텐츠의 목적, 참고 링크, 현재 고민하고 계신 점을 자유롭게 적어 주세요."></textarea>
          </div>
          <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:rgba(255,255,255,0.75);cursor:pointer;">
            <input type="checkbox" required checked /> 개인정보 수집·이용에 동의합니다. *
          </label>
          <div style="margin-top:8px;">
            <button type="submit" class="btn-lime" style="width:100%;justify-content:center;font-size:16px;">
              문의 보내기 ↗
            </button>
          </div>
        </form>
      `);
    }

    const TEMPLATE_CATALOG = {
      "DM-01": {
        code: "DM-01",
        title: "기업 공식 모던 표준형",
        categoryLabel: "기업 · B2B",
        summary: "깨끗한 화이트 헤더와 강렬한 중앙 헤드라인, 풀폭 비주얼로 기업의 신뢰도와 전문성을 단번에 전달하는 공식 표준형입니다.",
        image: "assets/mobbin-tpl-01.jpg?v=20261212-57",
        duration: "약 3~4주 (3일 내 첫 화면 시안 공유)",
        recommendedFor: ["공식 회사소개서가 필요한 B2B·제조·IT 기업", "깔끔하고 신뢰감 있는 한국형 기업 홈페이지 리뉴얼 팀"],
        sections: ["화이트 미니멀 GNB & 중앙 히어로", "핵심 사업 영역 & 고객 사례 영상", "서비스·제품 특장점 그리드", "제휴 및 프로젝트 상담 동선"]
      },
      "DM-02": {
        code: "DM-02",
        title: "대학·교육·커뮤니티형",
        categoryLabel: "대학 · 교육",
        summary: "직관적인 상단 메뉴와 따뜻한 멀티 포토 갤러리로 학과, 교육기관, 팀 문화와 구성원의 이야기를 생생하게 전달하는 타입입니다.",
        image: "assets/mobbin-tpl-02.jpg?v=20261212-57",
        duration: "약 3~4주 (3일 내 첫 화면 시안 공유)",
        recommendedFor: ["대학 학과·아카데미·교육기관·비영리 단체", "팀 문화와 채용, 학생 활동 사진을 돋보이게 하고 싶은 조직"],
        sections: ["듀얼 CTA 상단 헤더 & 스토리 히어로", "멀티 포토 아카이브·갤러리 스트립", "커리큘럼·프로그램 상세 안내", "입학·수강 상담 바로가기"]
      },
      "DM-03": {
        code: "DM-03",
        title: "B2B 서비스·솔루션 전환형",
        categoryLabel: "기업 · B2B",
        summary: "좌측 핵심 가치 메시지와 우측 곡선 비주얼 분할로 방문자의 시선을 자연스럽게 미션과 상담 신청으로 이끄는 고전환 기업형입니다.",
        image: "assets/mobbin-tpl-03.jpg?v=20261212-57",
        duration: "약 2~3주 (3일 내 첫 화면 시안 공유)",
        recommendedFor: ["B2B 솔루션·컨설팅·서비스 플랫폼 기업", "명확한 도입 문의와 데모 신청 전환이 핵심인 팀"],
        sections: ["좌우 분할 설득형 히어로 & 즉시 CTA", "브랜드 미션 & 핵심 강점 소개", "도입 프로세스 & 고객 후기", "상담·데모 신청 전용 폼"]
      },
      "DM-04": {
        code: "DM-04",
        title: "브랜드·스튜디오 에디토리얼형",
        categoryLabel: "브랜드 · 랜딩",
        summary: "오프화이트 캔버스 위 볼드한 디스플레이 타이포와 감각적인 화보 구성으로 브랜드의 정체성과 감도를 높이는 에디토리얼형입니다.",
        image: "assets/mobbin-tpl-04.jpg?v=20261212-57",
        duration: "약 2~3주 (3일 내 첫 화면 시안 공유)",
        recommendedFor: ["디자인 스튜디오·F&B·로컬 프리미엄 브랜드", "군더더기 없는 에디토리얼 톤으로 첫인상을 각인시키고 싶은 팀"],
        sections: ["대형 볼드 타이포그래피 히어로", "풀폭 브랜드 화보 & 스토리텔링", "제품·서비스 큐레이션 섹션", "미니멀 구독·문의 연결"]
      },
      "DM-05": {
        code: "DM-05",
        title: "AI·IT 테크 플랫폼형",
        categoryLabel: "콘텐츠 · AI",
        summary: "은은한 그리드 캔버스와 명확한 제품 미리보기 카드로 복잡한 기술·AI 서비스를 쉽고 세련되게 설명하는 플랫폼형입니다.",
        image: "assets/mobbin-tpl-05.jpg?v=20261212-57",
        duration: "약 3~4주 (3일 내 첫 화면 시안 공유)",
        recommendedFor: ["AI·SaaS·IT 솔루션·테크 스타트업", "제품 UI와 기술 구조를 한눈에 보여줘야 하는 팀"],
        sections: ["그리드 백그라운드 테크 히어로", "제품 기능·워크플로우 인터랙티브 카드", "산업별 적용 사례 & 파트너 로고", "API·기업 도입 상담 모듈"]
      },
      "DM-06": {
        code: "DM-06",
        title: "다크모드 테크 쇼케이스형",
        categoryLabel: "콘텐츠 · AI",
        summary: "깊이 있는 다크모드와 선명한 포인트 컬러, 제품 화면 쇼케이스로 혁신적인 브랜드 이미지를 만드는 하이엔드 테크형입니다.",
        image: "assets/mobbin-tpl-06.jpg?v=20261212-57",
        duration: "약 3~4주 (3일 내 첫 화면 시안 공유)",
        recommendedFor: ["신규 디지털 제품 런칭·테크 컨퍼런스·AI 서비스", "강렬한 다크모드 비주얼로 차별화하고 싶은 브랜드"],
        sections: ["다크모드 상단 바 & 그라데이션 히어로", "제품 인터페이스 풀스크린 쇼케이스", "핵심 스펙·성능 하이라이트", "사전 신청·도입 문의 CTA"]
      },
      "DM-07": {
        code: "DM-07",
        title: "건축·공간·라이프스타일형",
        categoryLabel: "브랜드 · 랜딩",
        summary: "선명한 컬러 블록과 채광 가득한 공간 화보, 플로팅 스토리 카드로 공간 브랜드의 매력을 입체적으로 전하는 타입입니다.",
        image: "assets/mobbin-tpl-07.jpg?v=20261212-57",
        duration: "약 2~3주 (3일 내 첫 화면 시안 공유)",
        recommendedFor: ["건축·인테리어·병원·호텔·라이프스타일 브랜드", "공간의 분위기와 고객 스토리를 감각적으로 보여줄 팀"],
        sections: ["미니멀 화이트 네비게이션 & 컬러 블록 히어로", "공간 화보 & 플로팅 고객 스토리 카드", "공간·모델별 상세 가이드", "방문 예약·오시는 길 연동"]
      },
      "DM-08": {
        code: "DM-08",
        title: "풀스크린 캠페인·브랜드 필름형",
        categoryLabel: "행사 · 캠페인",
        summary: "화면을 가득 채우는 역동적인 비주얼과 절제된 좌측 타이포·라인 버튼으로 강한 몰입감을 주는 캠페인·런칭 특화형입니다.",
        image: "assets/mobbin-tpl-08.jpg?v=20261212-57",
        duration: "약 2~3주 (3일 내 첫 화면 시안 공유)",
        recommendedFor: ["신규 브랜드 캠페인·모빌리티·스포츠·전시 행사", "영상과 전면 사진으로 압도적인 첫 화면을 원하는 팀"],
        sections: ["100vh 풀블리드 비주얼/필름 히어로", "스토리라인 스크롤 전개 섹션", "행사·캠페인 주요 프로그램 안내", "참여 신청·제휴 문의 연결"]
      },
      "DM-09": {
        code: "DM-09",
        title: "바이오·헬스케어 브랜드 공식형",
        categoryLabel: "기업 · B2B",
        summary: "감성적인 자연광 브랜드 히어로에 연구 실적·임상 근거·제품 라인업·최신 뉴스를 명쾌하게 배치한 한국형 프리미엄 기업 사이트입니다. (PC · 모바일 전용 화면 지원)",
        image: "assets/mobbin-tpl-09.jpg?v=20261212-58",
        mobileImage: "assets/mobbin-tpl-09-mobile.jpg?v=20261212-58",
        duration: "약 3~4주 (3일 내 첫 화면 시안 공유)",
        recommendedFor: ["바이오·헬스케어·제약·건강기능식품·뷰티 기업", "과학적 신뢰 지표와 감성적 브랜드 스토리텔링을 함께 담고 싶은 팀"],
        sections: ["감성 자연광 풀블리드 히어로", "핵심 연구 지표 & 브랜드 신뢰 섹션", "임상 근거·제품 솔루션 카드 슬라이드", "뉴스룸·채용·문의 통합 푸터"]
      }
    };

    const selectedTemplates = [];

    function syncTemplateTrayUI() {
      const tray = document.getElementById("tplSelectionTray");
      const countEl = document.getElementById("tplTrayCount");
      const chipsEl = document.getElementById("tplTrayChips");
      const ctaBtn = document.getElementById("tplTrayCtaBtn");

      document.querySelectorAll(".tpl-card[data-tpl-code]").forEach((card) => {
        const code = card.dataset.tplCode;
        const picked = selectedTemplates.includes(code);
        card.classList.toggle("is-selected", picked);
        const btn = card.querySelector(".js-pick-tpl");
        if (btn) {
          btn.classList.toggle("is-picked", picked);
          btn.textContent = picked ? "담김 ✓" : "담기 +";
        }
      });

      const viewerPickBtn = document.getElementById("tplViewerPickBtn");
      if (viewerPickBtn && viewerPickBtn.dataset.tplCode) {
        const code = viewerPickBtn.dataset.tplCode;
        const picked = selectedTemplates.includes(code);
        viewerPickBtn.classList.toggle("is-picked", picked);
        viewerPickBtn.textContent = picked ? "담김 ✓" : "담기 +";
      }

      if (!tray || !countEl || !chipsEl || !ctaBtn) return;
      countEl.textContent = `선택한 템플릿 ${selectedTemplates.length}/3`;
      chipsEl.innerHTML = selectedTemplates
        .map((code) => {
          const item = TEMPLATE_CATALOG[code];
          if (!item) return "";
          return `<span class="tpl-tray-chip">${item.code} ${item.title}<button type="button" data-remove-tpl="${code}" aria-label="${item.title} 제거">✕</button></span>`;
        })
        .join("");
      chipsEl.querySelectorAll("[data-remove-tpl]").forEach((rmBtn) => {
        rmBtn.addEventListener("click", () => toggleSelectTemplate(rmBtn.dataset.removeTpl));
      });
      ctaBtn.href = `contact.html?templates=${encodeURIComponent(selectedTemplates.join(","))}`;
      tray.classList.toggle("is-visible", selectedTemplates.length > 0);
    }

    function toggleSelectTemplate(code) {
      if (!TEMPLATE_CATALOG[code]) return;
      const idx = selectedTemplates.indexOf(code);
      if (idx > -1) {
        selectedTemplates.splice(idx, 1);
      } else {
        if (selectedTemplates.length >= 3) {
          selectedTemplates.shift();
        }
        selectedTemplates.push(code);
      }
      syncTemplateTrayUI();
    }

    const tplCodesOrder = Object.keys(TEMPLATE_CATALOG);
    let currentViewerCode = null;
    const viewerModal = document.getElementById("tplFullscreenViewer");
    const viewerShell = document.getElementById("tplBrowserShell");

    function closeTemplateViewer() {
      if (!viewerModal) return;
      viewerModal.classList.remove("is-open");
      viewerModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      currentViewerCode = null;
    }

    function openTemplateDrawer(code) {
      const t = TEMPLATE_CATALOG[code];
      if (!t || !viewerModal) return;
      currentViewerCode = code;

      document.getElementById("tplViewerCode").textContent = t.code;
      document.getElementById("tplViewerTitle").textContent = t.title;
      document.getElementById("tplViewerCat").textContent = t.categoryLabel;
      const sideCat = document.getElementById("tplViewerSideCat");
      const sideTitle = document.getElementById("tplViewerSideTitle");
      if (sideCat) sideCat.textContent = `${t.code} · ${t.categoryLabel}`;
      if (sideTitle) sideTitle.textContent = t.title;
      document.getElementById("tplViewerUrl").textContent = `darammedia.com/template/${t.code.toLowerCase()}`;
      const imgEl = document.getElementById("tplViewerImg");
      if (imgEl) {
        imgEl.src = t.image;
        imgEl.alt = `${t.title} 풀페이지 미리보기`;
      }
      const canvasEl = viewerModal.querySelector(".tpl-viewer-canvas");
      if (canvasEl) canvasEl.scrollTop = 0;
      document.getElementById("tplViewerSummary").textContent = t.summary;
      document.getElementById("tplViewerDuration").textContent = t.duration;
      document.getElementById("tplViewerTarget").innerHTML = t.recommendedFor.map((i) => `<li>${i}</li>`).join("");
      document.getElementById("tplViewerSections").innerHTML = t.sections.map((i) => `<li>${i}</li>`).join("");

      const ctaHref = `contact.html?templates=${encodeURIComponent(t.code)}`;
      const topCta = document.getElementById("tplViewerCtaBtn");
      const sideCta = document.getElementById("tplViewerSideCtaBtn");
      if (topCta) topCta.href = ctaHref;
      if (sideCta) sideCta.href = ctaHref;

      const pickBtn = document.getElementById("tplViewerPickBtn");
      if (pickBtn) {
        pickBtn.dataset.tplCode = t.code;
      }
      syncTemplateTrayUI();

      // Reset to PC full-screen frame on open
      viewerShell?.classList.remove("is-tablet", "is-mobile");
      viewerShell?.classList.add("is-pc");
      viewerModal.querySelectorAll(".tpl-device-btn").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.device === "pc");
      });

      viewerModal.classList.add("is-open");
      viewerModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
    }

    if (viewerModal) {
      document.getElementById("tplViewerCloseBtn")?.addEventListener("click", closeTemplateViewer);
      document.getElementById("tplViewerPickBtn")?.addEventListener("click", () => {
        if (currentViewerCode) toggleSelectTemplate(currentViewerCode);
      });
      viewerModal.querySelectorAll(".tpl-device-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.dataset.device || "pc";
          viewerModal.querySelectorAll(".tpl-device-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
          viewerShell?.classList.remove("is-pc", "is-tablet", "is-mobile");
          viewerShell?.classList.add(`is-${mode}`);
          if (currentViewerCode && TEMPLATE_CATALOG[currentViewerCode]) {
            const item = TEMPLATE_CATALOG[currentViewerCode];
            const imgEl = document.getElementById("tplViewerImg");
            if (imgEl) {
              imgEl.src = mode === "mobile" && item.mobileImage ? item.mobileImage : item.image;
            }
            const canvasEl = viewerModal.querySelector(".tpl-viewer-canvas");
            if (canvasEl) canvasEl.scrollTop = 0;
          }
        });
      });
      document.getElementById("tplViewerPrevBtn")?.addEventListener("click", () => {
        if (!currentViewerCode) return;
        const idx = tplCodesOrder.indexOf(currentViewerCode);
        const prev = tplCodesOrder[(idx - 1 + tplCodesOrder.length) % tplCodesOrder.length];
        openTemplateDrawer(prev);
      });
      document.getElementById("tplViewerNextBtn")?.addEventListener("click", () => {
        if (!currentViewerCode) return;
        const idx = tplCodesOrder.indexOf(currentViewerCode);
        const next = tplCodesOrder[(idx + 1) % tplCodesOrder.length];
        openTemplateDrawer(next);
      });
      window.addEventListener("keydown", (e) => {
        if (!viewerModal.classList.contains("is-open")) return;
        if (e.key === "Escape") closeTemplateViewer();
        if (e.key === "ArrowLeft") document.getElementById("tplViewerPrevBtn")?.click();
        if (e.key === "ArrowRight") document.getElementById("tplViewerNextBtn")?.click();
      });
    }

    // Wire Template Hub Filters, Mood Chips, Search & Selection Tray (work.html)
    const tplGrid = document.getElementById("tplCardGrid");
    if (tplGrid) {
      let activeCat = "all";
      let activeMood = "all";
      let searchQuery = "";

      const catBtns = document.querySelectorAll(".tpl-cat-btn[data-tpl-cat]");
      const moodToggle = document.getElementById("tplMoodToggle");
      const moodBar = document.getElementById("tplMoodBar");
      const moodChips = document.querySelectorAll(".tpl-mood-chip[data-tpl-mood]");
      const searchInput = document.getElementById("tplSearchInput");
      const countLabel = document.getElementById("tplCountLabel");
      const emptyState = document.getElementById("tplEmptyState");
      const resetFiltersBtn = document.getElementById("tplResetFiltersBtn");

      function applyTemplateFilters() {
        const cards = tplGrid.querySelectorAll(".tpl-card[data-tpl-code]");
        let visibleCount = 0;
        const q = searchQuery.trim().toLowerCase();
        cards.forEach((card) => {
          const catMatch = activeCat === "all" || card.dataset.tplCat === activeCat;
          const moods = (card.dataset.tplMoods || "").split(",");
          const moodMatch = activeMood === "all" || moods.includes(activeMood);
          const hay = (card.dataset.tplSearch || "") + " " + (card.querySelector(".tpl-card-title")?.textContent || "");
          const searchMatch = !q || hay.toLowerCase().includes(q);
          const show = catMatch && moodMatch && searchMatch;
          card.classList.toggle("is-hidden", !show);
          if (show) visibleCount += 1;
        });
        if (countLabel) countLabel.textContent = `총 ${visibleCount}개 템플릿`;
        if (emptyState) emptyState.hidden = visibleCount > 0;
        if (moodToggle) moodToggle.classList.toggle("has-mood", activeMood !== "all");
      }

      catBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.tplCat || "all";
          catBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
          applyTemplateFilters();
        });
      });

      moodToggle?.addEventListener("click", () => {
        const next = !moodBar?.classList.contains("is-open");
        moodBar?.classList.toggle("is-open", next);
        moodToggle.classList.toggle("is-open", next);
        moodToggle.setAttribute("aria-expanded", String(next));
      });

      moodChips.forEach((chip) => {
        chip.addEventListener("click", () => {
          activeMood = chip.dataset.tplMood || "all";
          moodChips.forEach((c) => c.classList.toggle("is-active", c === chip));
          applyTemplateFilters();
        });
      });

      searchInput?.addEventListener("input", (e) => {
        searchQuery = e.target.value || "";
        applyTemplateFilters();
      });

      resetFiltersBtn?.addEventListener("click", () => {
        activeCat = "all";
        activeMood = "all";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        catBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.tplCat === "all"));
        moodChips.forEach((c) => c.classList.toggle("is-active", c.dataset.tplMood === "all"));
        applyTemplateFilters();
      });

      document.querySelectorAll(".js-open-tpl").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          openTemplateDrawer(el.dataset.tplCode);
        });
      });

      document.querySelectorAll(".js-pick-tpl").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleSelectTemplate(btn.dataset.tplCode);
        });
      });

      document.getElementById("tplTrayResetBtn")?.addEventListener("click", () => {
        selectedTemplates.length = 0;
        syncTemplateTrayUI();
      });
    }

    // Expose template lookup & inquiry drawer opener
    window.__DARAM_TEMPLATES__ = TEMPLATE_CATALOG;
    window.__DARAM_OPEN_INQUIRY__ = openInquiryDrawer;

    document.querySelectorAll(".js-open-service").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openServiceDrawer(el.dataset.serviceId);
      });
    });

    document.querySelectorAll(".js-open-case").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openCaseDrawer(el.dataset.caseId);
      });
    });

    document.querySelectorAll(".js-open-inquiry").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openInquiryDrawer();
      });
    });

    closeBtn?.addEventListener("click", closeDrawer);
    backdrop?.addEventListener("click", closeDrawer);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
  }

  /* ------------------------------------------------------------------------
     8. KO / EN INSTANT LANGUAGE TOGGLE
     ------------------------------------------------------------------------ */
  function initLangSwitch() {
    const btn = document.getElementById("langSwitchBtn");
    if (!btn) return;
    let isEn = false;

    const dict = {
      galleryTitle: {
        ko: "브랜드의 진심이 웹과 디자인을 통해<br/>사람들에게 온전히 닿도록 만듭니다.",
        en: "We craft digital screens where your brand's<br/>true story reaches the right people."
      },
      galleryDesc: {
        ko: "다람미디어는 웹 기획과 디자인을 중심으로 브랜드 콘텐츠, 디지털 캠페인, AI 실무 교육을 한 흐름으로 설계하는 스튜디오입니다. 교육기관, B2B 기업, 국제 행사까지 각 방문자가 무엇을 찾고 어디로 이동해야 하는지 명확하게 정리합니다.",
        en: "DARAM MEDIA designs responsive websites, brand films, performance campaigns, and hands-on AI workshops in one connected flow — verified directly on real desktop and mobile screens."
      }
    };

    btn.addEventListener("click", () => {
      isEn = !isEn;
      btn.textContent = isEn ? "EN / KO" : "KO / EN";
      Object.entries(dict).forEach(([key, val]) => {
        const node = document.querySelector(`[data-i18n="${key}"]`);
        if (node) node.innerHTML = isEn ? val.en : val.ko;
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. MOBILE HERO 3-CARD ROLLING CAROUSEL (Auto-Roll + Swipe + Dot Sync)
     ------------------------------------------------------------------------ */
  function initMobileHeroCarousel() {
    const track = document.querySelector(".escape-hero__cards-grid");
    const dotsWrap = document.getElementById("heroCardsDots");
    if (!track || !dotsWrap) return;

    const cards = Array.from(track.querySelectorAll(".escape-spec-card"));
    const dots = Array.from(dotsWrap.querySelectorAll("button[data-slide]"));
    if (cards.length < 2) return;

    let currentIdx = 0;
    let autoTimer = null;
    let userPaused = false;

    const setActiveDot = (idx) => {
      currentIdx = idx;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    };

    const scrollToCard = (idx) => {
      const target = cards[idx];
      if (!target) return;
      const offset = target.offsetLeft - (track.clientWidth - target.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, offset), behavior: "smooth" });
      setActiveDot(idx);
    };

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.slide || 0);
        scrollToCard(idx);
        restartAuto();
      });
    });

    let scrollDebounce = null;
    track.addEventListener("scroll", () => {
      if (window.innerWidth > 680) return;
      clearTimeout(scrollDebounce);
      scrollDebounce = setTimeout(() => {
        const center = track.scrollLeft + track.clientWidth / 2;
        let closest = 0;
        let minDist = Infinity;
        cards.forEach((card, i) => {
          const cardCenter = card.offsetLeft + card.clientWidth / 2;
          const dist = Math.abs(center - cardCenter);
          if (dist < minDist) {
            minDist = dist;
            closest = i;
          }
        });
        setActiveDot(closest);
      }, 80);
    }, { passive: true });

    const startAuto = () => {
      stopAuto();
      if (window.innerWidth > 680 || userPaused) return;
      autoTimer = setInterval(() => {
        if (window.innerWidth > 680 || userPaused) return;
        const nextIdx = (currentIdx + 1) % cards.length;
        scrollToCard(nextIdx);
      }, 3600);
    };

    const stopAuto = () => {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    };

    const restartAuto = () => {
      stopAuto();
      startAuto();
    };

    track.addEventListener("touchstart", () => {
      userPaused = true;
      stopAuto();
    }, { passive: true });

    track.addEventListener("touchend", () => {
      userPaused = false;
      setTimeout(startAuto, 4000);
    }, { passive: true });

    window.addEventListener("resize", () => {
      if (window.innerWidth <= 680) {
        startAuto();
      } else {
        stopAuto();
      }
    });

    startAuto();
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initCharacterScatter();
    initRevealObservers();
    initScrollMotion();
    initMobileHeroCarousel();
    initCursorAndPreview();
    initNavigation();
    initProjectFilter();
    initDrawers();
    initLangSwitch();

    window.addEventListener("load", () => {
      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    });

    // Footer One-Click Email Copy & Back-to-Top Triggers
    document.querySelectorAll(".js-copy-email").forEach((btn) => {
      btn.addEventListener("click", () => {
        const email = btn.dataset.email || "info@darammedia.com";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email);
        }
        const orig = btn.textContent;
        btn.textContent = "COPIED ✓";
        btn.classList.add("is-copied");
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove("is-copied");
        }, 2000);
      });
    });

    document.querySelectorAll(".js-copy-address").forEach((btn) => {
      btn.addEventListener("click", () => {
        const addr = btn.dataset.address || "경기도 오산시 청학로 45, 지성1관 5103호";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(addr).catch(() => {});
        } else {
          const ta = document.createElement("textarea");
          ta.value = addr;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta);
        }
        const orig = btn.textContent;
        btn.textContent = "복사됨 ✓";
        btn.classList.add("is-copied");
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove("is-copied");
        }, 2000);
      });
    });

    document.querySelectorAll(".js-footer-top").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.querySelectorAll(".js-footer-email-form").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector("input[name='footerEmail']");
        const email = (input?.value || "").trim();
        const contactForm = document.getElementById("daramContactPageForm");
        if (contactForm) {
          const emailField = contactForm.querySelector("[name='email']");
          if (emailField && email) emailField.value = email;
          contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
          setTimeout(() => {
            contactForm.querySelector("[name='clientName']")?.focus();
          }, 420);
          return;
        }
        if (typeof window.__DARAM_OPEN_INQUIRY__ === "function" && document.getElementById("slideDrawer")) {
          window.__DARAM_OPEN_INQUIRY__("", email);
          return;
        }
        const targetUrl = email
          ? `contact.html?email=${encodeURIComponent(email)}#daramContactPageForm`
          : "contact.html#daramContactPageForm";
        window.location.href = targetUrl;
      });
    });

    // Living Breathing Amoeba Organic Monotone Canvas (#insightAmoebaBg in HOW WE WORK.)
    const amoebaSvg = document.getElementById("insightAmoebaBg");
    const studioSec = document.getElementById("studio");
    if (amoebaSvg && studioSec) {
      const paths = Array.from(amoebaSvg.querySelectorAll(".amoeba-blob"));
      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isCompact = window.innerWidth <= 680;
      const speedMul = isCompact ? 0.78 : 1.0;

      // 7 larger, plump convex ("볼록") living amoeba surfaces that swell & organically overlap each other
      const specs = [
        { cx: 230,  cy: 250, rx: 380, ry: 300, driftX: 62, driftY: 46, dSpd: 0.16, pFactor:  34, seed: 0.4 },
        { cx: 650,  cy: 155, rx: 310, ry: 235, driftX: 54, driftY: 42, dSpd: 0.19, pFactor: -26, seed: 1.9 },
        { cx: 1185, cy: 245, rx: 375, ry: 315, driftX: 64, driftY: 48, dSpd: 0.14, pFactor:  38, seed: 3.1 },
        { cx: 740,  cy: 495, rx: 430, ry: 320, driftX: 58, driftY: 50, dSpd: 0.13, pFactor: -32, seed: 4.7 },
        { cx: 195,  cy: 750, rx: 345, ry: 275, driftX: 56, driftY: 44, dSpd: 0.17, pFactor:  30, seed: 6.2 },
        { cx: 580,  cy: 830, rx: 315, ry: 235, driftX: 52, driftY: 40, dSpd: 0.21, pFactor: -24, seed: 7.8 },
        { cx: 1210, cy: 745, rx: 370, ry: 305, driftX: 60, driftY: 46, dSpd: 0.15, pFactor:  36, seed: 9.3 }
      ];

      // Low-order smooth harmonic modes (m=2 oval stretch + m=3 gentle pillowy 3-lobe swell + deep breathing scale)
      // Mathematically guarantees plump, outward-bulging convex ("볼록") silhouettes that expand & overlap cleanly
      const N_PTS = 12;
      const blobs = specs.map((s, idx) => ({
        ...s,
        el: paths[idx],
        m2Amp: 0.085 + 0.03 * Math.abs(Math.sin(s.seed * 1.7)),
        m2Freq: (0.22 + 0.09 * Math.abs(Math.cos(s.seed * 1.3))) * speedMul,
        m2Phase: s.seed * 2.1,
        m3Amp: 0.055 + 0.02 * Math.abs(Math.cos(s.seed * 2.3)),
        m3Freq: (0.17 + 0.08 * Math.abs(Math.sin(s.seed * 1.9))) * speedMul,
        m3Phase: s.seed * 3.4,
        breathAmp: 0.15 + 0.035 * (idx % 3),
        breathFreq: (0.26 + 0.07 * (idx % 3)) * speedMul
      })).filter((b) => b.el);

      // Closed Catmull-Rom spline -> plump, pillowy C2 cubic Bezier SVG path
      function buildSmoothPath(pts) {
        const len = pts.length;
        let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
        for (let i = 0; i < len; i++) {
          const p0 = pts[(i - 1 + len) % len];
          const p1 = pts[i];
          const p2 = pts[(i + 1) % len];
          const p3 = pts[(i + 2) % len];
          const c1x = p1.x + (p2.x - p0.x) / 5.6;
          const c1y = p1.y + (p2.y - p0.y) / 5.6;
          const c2x = p2.x - (p3.x - p1.x) / 5.6;
          const c2y = p2.y - (p3.y - p1.y) / 5.6;
          d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
        }
        return d + " Z";
      }

      let isVisible = true;
      let rafId = null;
      const startTime = performance.now();

      function renderAmoebas(now) {
        const t = (now - startTime) / 1000;
        const rect = studioSec.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const normScroll = Math.max(-1, Math.min(1, ((vh * 0.5) - (rect.top + rect.height * 0.5)) / (vh + rect.height)));

        for (let i = 0; i < blobs.length; i++) {
          const b = blobs[i];
          const dx = Math.sin(t * b.dSpd * speedMul + b.seed) * b.driftX;
          const dy = Math.cos(t * (b.dSpd * 0.82) * speedMul + b.seed * 1.4) * b.driftY + normScroll * b.pFactor;
          const cx = b.cx + dx;
          const cy = b.cy + dy;
          const rot = Math.sin(t * 0.08 * speedMul + b.seed) * 0.18;
          const breath = 1 + Math.sin(t * b.breathFreq + b.seed) * b.breathAmp;

          const pts = new Array(N_PTS);
          for (let k = 0; k < N_PTS; k++) {
            const theta = (k / N_PTS) * Math.PI * 2;
            const swell2 = Math.cos(2 * theta - (t * b.m2Freq + b.m2Phase)) * b.m2Amp;
            const swell3 = Math.cos(3 * theta + (t * b.m3Freq + b.m3Phase)) * b.m3Amp;
            const rScale = breath * (1 + swell2 + swell3);
            const a = theta + rot;
            pts[k] = {
              x: cx + Math.cos(a) * b.rx * rScale,
              y: cy + Math.sin(a) * b.ry * rScale
            };
          }
          b.el.setAttribute("d", buildSmoothPath(pts));
        }

        if (!reduceMotion && isVisible) {
          rafId = window.requestAnimationFrame(renderAmoebas);
        } else {
          rafId = null;
        }
      }

      // Always render initial organic frame immediately
      renderAmoebas(startTime);

      if (!reduceMotion && "IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
            if (isVisible && !rafId) {
              rafId = window.requestAnimationFrame(renderAmoebas);
            } else if (!isVisible && rafId) {
              window.cancelAnimationFrame(rafId);
              rafId = null;
            }
          },
          { rootMargin: "120px 0px" }
        );
        io.observe(studioSec);
      }
    }

    // Mobile Header Style B 4-Beat Motion (Zero Green Line): Acorn House (Peek) -> Clean Parabolic Leap -> Touchdown -> Official Logo Lock
    (function initHeaderSquirrelStory() {
      const headerEl = document.getElementById("siteHeader");
      const acornBtn = document.getElementById("headerAcornHome");
      const logoEl = document.getElementById("headerBrandLogo");
      const squirrelEl = document.getElementById("headerLeapSquirrel");
      const sparklesEl = document.getElementById("headerLandSparkles");
      if (!headerEl || !acornBtn || !logoEl || !squirrelEl || !sparklesEl) return;

      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      let animRaf = null;
      let isPlaying = false;
      let isScrolling = false;
      let scrollIdleTimer = null;

      function resetToOfficialLogo() {
        if (animRaf) {
          window.cancelAnimationFrame(animRaf);
          animRaf = null;
        }
        isPlaying = false;
        squirrelEl.style.opacity = "0";
        sparklesEl.style.opacity = "0";
        logoEl.classList.remove("is-squirrel-away", "is-logo-pop");
      }

      window.addEventListener("scroll", () => {
        isScrolling = true;
        // Immediately pause & lock official logo whenever user scrolls so sticky header never distracts
        if (isPlaying) {
          resetToOfficialLogo();
        }
        if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
        scrollIdleTimer = setTimeout(() => {
          isScrolling = false;
        }, 420);
      }, { passive: true });

      function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
      function easeInOutQuad(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

      function playStory(forceAtTop) {
        if (window.innerWidth > 680 || isPlaying) return;
        if (!forceAtTop && (isScrolling || (window.scrollY || window.pageYOffset) > 24)) return;
        const hRect = headerEl.getBoundingClientRect();
        const aRect = acornBtn.getBoundingClientRect();
        const lRect = logoEl.getBoundingClientRect();
        if (!aRect.width || !lRect.width) return;

        isPlaying = true;
        if (animRaf) window.cancelAnimationFrame(animRaf);

        // Start point: Acorn house doorway bottom-center (feet baseline)
        const x0 = (aRect.left - hRect.left) + aRect.width * 0.62;
        const y0 = (aRect.top - hRect.top) + aRect.height * 0.84;
        // Target point: Exact squirrel perch on official "daram media" logo (above "a-r-a")
        const x1 = (lRect.left - hRect.left) + lRect.width * 0.47;
        const y1 = (lRect.top - hRect.top) + lRect.height * 0.46;
        // Mid-header bounce point (Hop #1 landing -> Hop #2 spring)
        const xMid = x0 + (x1 - x0) * 0.49;
        const yMid = Math.min(hRect.height - 10, y0 + 2);

        function setFrame(idx) {
          squirrelEl.style.backgroundPosition = `${idx * 20}% 0%`;
        }

        // Place sprite using feet-baseline anchor (x = center, y = bottom of sneakers)
        function placeFeet(fx, fy, sx, sy, rotDeg) {
          squirrelEl.style.transform = `translate3d(${(fx - 21).toFixed(1)}px, ${(fy - 39).toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)}) rotate(${rotDeg.toFixed(1)}deg)`;
        }

        sparklesEl.style.transform = `translate3d(${(x1 - 21).toFixed(1)}px, ${(y1 - 36).toFixed(1)}px, 0) scale(0.4)`;
        sparklesEl.style.opacity = "0";
        setFrame(0);

        // Hide official logo squirrel while 3D Daram is still inside his acorn house
        logoEl.classList.remove("is-logo-pop");
        logoEl.classList.add("is-squirrel-away");

        const tStart = performance.now();
        const T1_PEEK   = 380;             // 01: Eager crouch & peek out of acorn house
        const T2_HOP1   = T1_PEEK + 520;   // 02: Hop #1 ("팔짝!") ballistic gravity arc to mid-header
        const T3_SPRING = T2_HOP1 + 140;   // 03: Bouncy squash-and-crouch spring at mid-header
        const T4_HOP2   = T3_SPRING + 540; // 04: Hop #2 ("팔짝!") ballistic arc onto daram media logo
        const T5_PERCH  = T4_HOP2 + 360;   // 05: Happy upright perch + #66C303 sparkles
        const T6_LOCK   = T5_PERCH + 380;  // 06: Seamless cross-fade into 100% official SVG logo

        function tick(now) {
          const elapsed = now - tStart;

          if (elapsed < T1_PEEK) {
            // 01 · PEEK & CROUCH ANTICIPATION (Frame 0)
            const p = elapsed / T1_PEEK;
            const ep = easeOutCubic(p);
            // Anticipation squash right before launch (last 35% of peek)
            const crouch = p > 0.65 ? Math.sin(((p - 0.65) / 0.35) * Math.PI) * 0.12 : 0;
            setFrame(0);
            squirrelEl.style.opacity = String(Math.min(1, p * 2.8));
            placeFeet(x0 - 4 + ep * 6, y0, (0.64 + ep * 0.24) * (1 + crouch), (0.64 + ep * 0.24) * (1 - crouch), 0);
          } else if (elapsed < T2_HOP1) {
            // 02 · HOP #1 ("팔짝!") — Real ballistic gravity parabola + linear horizontal momentum
            const p = (elapsed - T1_PEEK) / (T2_HOP1 - T1_PEEK);
            const frame = p < 0.22 ? 1 : (p < 0.56 ? 2 : (p < 0.86 ? 3 : 4));
            setFrame(frame);
            const bx = x0 + (xMid - x0) * p;
            const hopH = 22;
            const by = y0 + (yMid - y0) * p - 4 * hopH * p * (1 - p);
            // Subtle launch stretch (p < 0.2) & aerodynamic pitch (-10deg up -> 0deg apex -> +8deg descent)
            const launchStretch = p < 0.2 ? Math.sin((p / 0.2) * Math.PI) * 0.08 : 0;
            const pitch = -10 * (1 - p) + 8 * p;
            squirrelEl.style.opacity = "1";
            placeFeet(bx, by, 0.90 - launchStretch * 0.5, 0.90 + launchStretch, pitch);
          } else if (elapsed < T3_SPRING) {
            // 03 · BOUNCY LANDING SQUASH & SPRING CROUCH (Frame 4 -> Frame 0)
            const p = (elapsed - T2_HOP1) / (T3_SPRING - T2_HOP1);
            setFrame(p < 0.45 ? 4 : 0);
            const sq = Math.sin(p * Math.PI) * 0.14;
            squirrelEl.style.opacity = "1";
            placeFeet(xMid, yMid, 0.90 * (1 + sq), 0.90 * (1 - sq), 0);
          } else if (elapsed < T4_HOP2) {
            // 04 · HOP #2 ("팔짝!") — Ballistic arc soaring onto daram media logo
            const p = (elapsed - T3_SPRING) / (T4_HOP2 - T3_SPRING);
            const frame = p < 0.22 ? 1 : (p < 0.58 ? 2 : (p < 0.88 ? 3 : 4));
            setFrame(frame);
            const bx = xMid + (x1 - xMid) * p;
            const hopH = 20;
            const by = Math.max(36, yMid + (y1 - yMid) * p - 4 * hopH * p * (1 - p));
            const launchStretch = p < 0.2 ? Math.sin((p / 0.2) * Math.PI) * 0.08 : 0;
            const pitch = -11 * (1 - p) + 7 * p;
            squirrelEl.style.opacity = "1";
            placeFeet(bx, by, 0.92 - launchStretch * 0.5, 0.92 + launchStretch, pitch);
          } else if (elapsed < T5_PERCH) {
            // 05 · SOFT LANDING SETTLE -> HAPPY TA-DA PERCH (Frame 4 -> Frame 5) + #66C303 sparkles
            const p = (elapsed - T4_HOP2) / (T5_PERCH - T4_HOP2);
            setFrame(p < 0.22 ? 4 : 5);
            const landSq = p < 0.3 ? Math.sin((p / 0.3) * Math.PI) * 0.11 : 0;
            squirrelEl.style.opacity = "1";
            placeFeet(x1, y1, 0.92 * (1 + landSq), 0.92 * (1 - landSq), 0);
            const spOp = Math.sin(p * Math.PI);
            const spSc = 0.55 + easeOutCubic(p) * 0.52;
            sparklesEl.style.opacity = spOp.toFixed(3);
            sparklesEl.style.transform = `translate3d(${(x1 - 21).toFixed(1)}px, ${(y1 - 36).toFixed(1)}px, 0) scale(${spSc.toFixed(3)})`;
          } else if (elapsed < T6_LOCK) {
            // 06 · OFFICIAL LOGO LOCK: Frame 5 cross-fades cleanly into 100% exact official SVG logo squirrel
            const p = (elapsed - T5_PERCH) / (T6_LOCK - T5_PERCH);
            setFrame(5);
            if (p > 0.08 && logoEl.classList.contains("is-squirrel-away")) {
              logoEl.classList.remove("is-squirrel-away");
              logoEl.classList.add("is-logo-pop");
            }
            const fade = Math.max(0, 1 - p * 1.35);
            const sc = 0.92 - p * 0.14;
            squirrelEl.style.opacity = fade.toFixed(3);
            placeFeet(x1, y1, sc, sc, 0);
            sparklesEl.style.opacity = "0";
          } else {
            resetToOfficialLogo();
            return;
          }

          animRaf = window.requestAnimationFrame(tick);
        }

        animRaf = window.requestAnimationFrame(tick);
      }

      if (window.innerWidth <= 680) {
        setTimeout(() => playStory(false), 420);
        setInterval(() => {
          if (
            window.innerWidth <= 680 &&
            !isScrolling &&
            (window.scrollY || window.pageYOffset) <= 24 &&
            !document.body.classList.contains("no-scroll") &&
            !document.hidden
          ) {
            playStory(false);
          }
        }, 11000);
      }

      window.addEventListener("daram:lockHeaderLogo", resetToOfficialLogo);

      if (acornBtn.getAttribute("href") === "#top") {
        acornBtn.addEventListener("click", () => {
          setTimeout(() => {
            if ((window.scrollY || window.pageYOffset) <= 24) {
              playStory(true);
            }
          }, 480);
        });
      }

      window.addEventListener("resize", () => {
        if (window.innerWidth > 680) {
          resetToOfficialLogo();
        }
      });
    })();

    // Monumental Centered 3D Spiral Galaxy Canvas (#galleryDotClusters)
    (function initGalleryDotClusters() {
      const canvas = document.getElementById("galleryDotClusters");
      const section = document.getElementById("about");
      if (!canvas || !section) return;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let w = 0;
      let h = 0;
      let dpr = 1;
      let isVisible = false;
      let rafId = null;

      function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = canvas.clientWidth || window.innerWidth;
        h = canvas.clientHeight || window.innerHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window.addEventListener("resize", resize);

      const isMobile = window.innerWidth <= 680;

      // Color Balance: 68% Starlight White, 16% Signature Lime (#66C303), 16% Royal Purple (#9B66D4)
      function pickGalaxyColor(idx, distNorm) {
        // Warm luminous core tint near very center
        if (distNorm < 0.09 && idx % 3 !== 0) return [250, 246, 255];
        const mod = idx % 18;
        if (mod === 0 || mod === 6 || mod === 12) return [102, 195, 3];
        if (mod === 3 || mod === 9 || mod === 15) return [155, 102, 212];
        return [245, 244, 242];
      }

      // 1) Outer Deep-Space Background Starfield
      const bgStarCount = isMobile ? 95 : 180;
      const bgStars = Array.from({ length: bgStarCount }, (_, i) => ({
        nx: Math.random(),
        ny: Math.random(),
        r: 0.45 + Math.random() * 0.85,
        alphaMin: 0.05 + Math.random() * 0.05,
        alphaMax: 0.14 + Math.random() * 0.11,
        twinkleFreq: 0.35 + Math.random() * 0.65,
        twinklePhase: Math.random() * Math.PI * 2,
        rgb: i % 10 === 0 ? [155, 102, 212] : i % 14 === 0 ? [102, 195, 3] : [245, 244, 242]
      }));

      // 2) ONE Giant Centered Monumental Spiral Galaxy (airy un-clumped center + 4 sweeping spiral arms)
      const galaxyStarCount = isMobile ? 460 : 860;
      const galaxyStars = Array.from({ length: galaxyStarCount }, (_, i) => {
        const isCoreBulge = i < galaxyStarCount * 0.06;
        // Spread stars evenly across spiral arms (power 0.85 avoids central pileup!)
        const distNorm = isCoreBulge
          ? 0.03 + Math.pow(Math.random(), 0.85) * 0.25
          : 0.07 + Math.pow(Math.random(), 0.84) * 0.93;

        // 4 arms: arms 0 & 2 are primary dense arms, arms 1 & 3 are secondary sweeping arms
        const armIdx = i % 4 === 1 && Math.random() < 0.45 ? 0 : i % 4 === 3 && Math.random() < 0.45 ? 2 : i % 4;
        const isMajorArm = armIdx % 2 === 0;
        const armBaseAngle = (armIdx / 4) * Math.PI * 2;

        // Sweeping logarithmic spiral twist (tighter near core, sweeping wide outward)
        const spiralTwist = Math.pow(distNorm, 0.78) * 4.85;
        const scatterWidth = isCoreBulge
          ? Math.PI * 2
          : (isMajorArm ? 0.26 : 0.38) + distNorm * 0.48;
        const armScatter = (Math.random() + Math.random() + Math.random() - 1.5) * scatterWidth;

        // Subtle vertical disc thickness (3D z-offset for volumetric galaxy feel)
        const zOffset = (Math.random() + Math.random() - 1) * (isCoreBulge ? 0.07 : 0.045 * (1 - distNorm * 0.5));
        const isBrightAnchor = !isCoreBulge && distNorm > 0.22 && i % 53 === 0;
        const isInnerZone = distNorm < 0.26;

        return {
          distNorm,
          baseTheta: armBaseAngle + spiralTwist + armScatter,
          zOffset,
          // Differential Kepler-like galactic rotation: inner core spins faster, outer arms majestic & slow
          angVel: 0.064 * (1.38 - Math.pow(distNorm, 0.65) * 0.86),
          // Smaller, finer circles in the central region so center stays airy & never clumped
          r: isBrightAnchor
            ? 1.9 + Math.random() * 0.7
            : isInnerZone
            ? 0.55 + Math.random() * 0.75
            : 0.7 + Math.random() * 1.15,
          alphaMin: isBrightAnchor ? 0.26 : isInnerZone ? 0.09 : 0.12 + (1 - distNorm) * 0.08,
          alphaMax: isBrightAnchor ? 0.44 : isInnerZone ? 0.22 : 0.24 + (1 - distNorm) * 0.14,
          shimmerFreq: 0.4 + Math.random() * 0.75,
          shimmerPhase: Math.random() * Math.PI * 2,
          rgb: pickGalaxyColor(i, distNorm)
        };
      });

      function wrapCoord(val, span, pad) {
        const total = span + pad * 2;
        let m = (val + pad) % total;
        if (m < 0) m += total;
        return m - pad;
      }

      function render(now) {
        if (!isVisible) {
          rafId = null;
          return;
        }
        const t = now * 0.001;
        ctx.clearRect(0, 0, w, h);

        const rect = section.getBoundingClientRect();
        const scrollTotal = Math.max(1, section.offsetHeight - h);
        const scrollProgress = Math.min(1, Math.max(0, -rect.top / scrollTotal));

        // 1) Deep-Space Background Starfield
        const bgShiftY = rect.top * 0.03;
        for (let i = 0; i < bgStars.length; i++) {
          const s = bgStars[i];
          const x = s.nx * w;
          const y = wrapCoord(s.ny * h + bgShiftY, h, 16);
          const pulse = 0.5 + 0.5 * Math.sin(t * s.twinkleFreq + s.twinklePhase);
          const a = s.alphaMin + (s.alphaMax - s.alphaMin) * pulse;
          ctx.fillStyle = `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2) Giant Centered Monumental Galaxy Parameters
        // Spans across almost the entire viewport width!
        const galRadius = isMobile ? Math.max(w * 0.78, 290) : Math.min(Math.max(w * 0.54, 620), 920);
        const cx = w * 0.5 + Math.sin(t * 0.08) * (isMobile ? 10 : 22);
        const cy = h * 0.5 + Math.cos(t * 0.065) * (isMobile ? 10 : 18) + (scrollProgress - 0.5) * -46;

        // Gentle 3D cosmic precession + subtle camera inclination shift on scroll
        const tilt = -0.36 + Math.sin(t * 0.07) * 0.045 + (scrollProgress - 0.5) * 0.12;
        const flat = 0.41 + Math.cos(t * 0.09) * 0.035 + (scrollProgress - 0.5) * 0.06;
        const cosTilt = Math.cos(tilt);
        const sinTilt = Math.sin(tilt);

        // Pure deep-black space (no diffused purple nebula haze) — render crisp revolving spiral galaxy stars
        for (let i = 0; i < galaxyStars.length; i++) {
          const st = galaxyStars[i];
          const theta = st.baseTheta + t * st.angVel;
          const rad = st.distNorm * galRadius;

          // Local 3D galaxy disc coordinates -> tilted viewport projection
          const lx = Math.cos(theta) * rad;
          const ly = Math.sin(theta) * rad * flat + st.zOffset * galRadius;
          const x = cx + lx * cosTilt - ly * sinTilt;
          const y = cy + lx * sinTilt + ly * cosTilt;

          // Skip off-viewport stars for crisp 60fps efficiency
          if (x < -20 || x > w + 20 || y < -20 || y > h + 20) continue;

          const pulse = 0.5 + 0.5 * Math.sin(t * st.shimmerFreq + st.shimmerPhase);
          const alpha = st.alphaMin + (st.alphaMax - st.alphaMin) * pulse;

          ctx.fillStyle = `rgba(${st.rgb[0]}, ${st.rgb[1]}, ${st.rgb[2]}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, st.r, 0, Math.PI * 2);
          ctx.fill();
        }

        rafId = requestAnimationFrame(render);
      }

      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting || false;
            if (isVisible && !rafId) {
              rafId = requestAnimationFrame(render);
            }
          },
          { rootMargin: "200px 0px" }
        );
        io.observe(section);
      } else {
        isVisible = true;
        rafId = requestAnimationFrame(render);
      }
    })();

    // Standalone Contact Page Form Handler (contact.html)
    const pageForm = document.getElementById("daramContactPageForm");
    if (pageForm) {
      const params = new URLSearchParams(window.location.search);
      const emailParam = params.get("email");
      if (emailParam) {
        const emailInput = pageForm.querySelector("[name='email']");
        if (emailInput) emailInput.value = emailParam;
      }
      const svcParam = params.get("service");
      if (svcParam) {
        const sel = pageForm.querySelector("[name='service']");
        if (sel) {
          Array.from(sel.options).forEach((opt) => {
            if (opt.value.includes(svcParam)) opt.selected = true;
          });
        }
      }
      const tplParam = params.get("templates");
      if (tplParam && window.__DARAM_TEMPLATES__) {
        const codes = tplParam.split(",").map((s) => s.trim()).filter((c) => window.__DARAM_TEMPLATES__[c]);
        if (codes.length > 0) {
          const banner = document.getElementById("contactSelectedTpls");
          if (banner) {
            banner.hidden = false;
            banner.innerHTML = `
              <div class="contact-selected-tpls__title">선택하신 참고 템플릿 (${codes.length}개)</div>
              <div class="contact-selected-tpls__chips">
                ${codes.map((c) => `<span class="contact-selected-tpls__chip">${c} · ${window.__DARAM_TEMPLATES__[c].title}</span>`).join("")}
              </div>
            `;
          }
          const msgArea = pageForm.querySelector("[name='message']");
          if (msgArea && !msgArea.value.trim()) {
            const labelList = codes.map((c) => `${c} (${window.__DARAM_TEMPLATES__[c].title})`).join(", ");
            msgArea.value = `[참고 희망 템플릿] ${labelList}\n위 템플릿 스타일을 참고해 우리 브랜드에 맞춰 제작/리뉴얼을 문의합니다.\n\n`;
          }
        }
      }
      pageForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = pageForm.querySelector("[name='clientName']")?.value || "고객";
        pageForm.innerHTML = `
          <div class="inquiry-thanks" style="background:#111;color:#fff;padding:48px 32px;border-radius:14px;">
            <h4 style="color:#66C303;font-size:30px;margin-bottom:14px;">문의가 접수되었습니다.</h4>
            <p style="margin-bottom:24px;color:rgba(255,255,255,0.84);line-height:1.65;">
              <strong>${name}</strong>님, 남겨주신 프로젝트 기본 정보를 확인했습니다.<br/>
              안상일 대표가 직접 검토한 뒤 남겨주신 이메일로 1영업일 이내에 회신드리겠습니다.
            </p>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <a href="index.html" class="btn-lime">홈으로 돌아가기 ↗</a>
              <a href="work.html" class="manifest-black-btn" style="border:1px solid rgba(255,255,255,0.3);">대표 프로젝트 보기 ↗</a>
            </div>
          </div>
        `;
      });
    }
  });
})();
