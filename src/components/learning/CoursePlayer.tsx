'use client';

import { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, CheckCircle, BookOpen, Award, Clock, ArrowLeft, Volume2 } from 'lucide-react';

interface Lesson {
  id: number;
  title: string;
  duration: string;
  instructor: {
    name: string;
    avatar: string;
    title: string;
  };
  content: {
    type: 'video' | 'text' | 'quiz';
    segments: Array<{
      timestamp: string;
      speaker: string;
      text: string;
      emphasis?: boolean;
    }>;
    quiz?: any;
  };
  completed: boolean;
}

interface Course {
  id: string;
  title: string;
  instructor: string;
  description: string;
  lessons: Lesson[];
}

interface CoursePlayerProps {
  courseId: string;
  onComplete: (score: number) => void;
  onBack: () => void;
}

export default function CoursePlayer({ courseId, onComplete, onBack }: CoursePlayerProps) {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSegment, setCurrentSegment] = useState(0);
  const [progress, setProgress] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<{[key: number]: string}>({});
  const [courseProgress, setCourseProgress] = useState<{[key: number]: boolean}>({});

  // 강의 데이터
  const getCourseData = (id: string): Course => {
    const courses: {[key: string]: Course} = {
      '1': {
        id: '1',
        title: '탄소배출권 거래 완전 정복',
        instructor: '김환경 박사',
        description: '탄소배출권의 기초부터 고급 거래 전략까지',
        lessons: [
          {
            id: 1,
            title: '탄소배출권의 역사와 발전',
            duration: '15분',
            completed: false,
            instructor: {
              name: '김환경 박사',
              avatar: '👨‍🏫',
              title: '환경경제학 전문가'
            },
            content: {
              type: 'video',
              segments: [
                {
                  timestamp: '00:00',
                  speaker: '김환경 박사',
                  text: '안녕하세요! 김환경 박사입니다. 오늘은 탄소배출권의 역사와 발전 과정에 대해 전문적으로 알아보겠습니다.',
                },
                {
                  timestamp: '00:30',
                  speaker: '김환경 박사',
                  text: '먼저 온실가스의 정의부터 시작하겠습니다. 온실가스란 이산화탄소(CO2), 메탄(CH4), 아산화질소(N2O) 등 지구 온난화를 유발하는 6대 가스를 말합니다.'
                },
                {
                  timestamp: '01:15',
                  speaker: '김환경 박사',
                  text: '1988년 IPCC(기후변화에 관한 정부간 협의체) 설립 이후, 과학적 근거를 바탕으로 기후변화 대응의 필요성이 대두되었습니다.',
                  emphasis: true
                },
                {
                  timestamp: '02:00',
                  speaker: '김환경 박사',
                  text: '1992년 브라질 리우에서 기후변화협약(UNFCCC)이 채택되었습니다. 이는 온실가스 농도 안정화를 목표로 한 최초의 국제협약이었죠.'
                },
                {
                  timestamp: '02:45',
                  speaker: '김환경 박사',
                  text: '1997년 교토의정서에서 혁신적인 개념이 도입됩니다. 바로 "탄소배출권 거래제도"입니다.',
                  emphasis: true
                },
                {
                  timestamp: '03:30',
                  speaker: '김환경 박사',
                  text: '교토의정서는 3가지 유연성 메커니즘을 제시했습니다. 첫째, 배출권거래제(ET), 둘째, 공동이행제도(JI), 셋째, 청정개발체제(CDM)입니다.'
                },
                {
                  timestamp: '04:15',
                  speaker: '김환경 박사',
                  text: '여기서 핵심 개념을 설명드리겠습니다. 1톤의 이산화탄소 감축량을 1 CER(Certified Emission Reduction)로 정의합니다.'
                },
                {
                  timestamp: '05:00',
                  speaker: '김환경 박사',
                  text: '2005년 2월 16일, 교토의정서가 공식 발효되면서 탄소시장이 본격 시작되었습니다. 같은 해 1월 EU ETS 1단계가 출범했죠.',
                  emphasis: true
                },
                {
                  timestamp: '05:45',
                  speaker: '김환경 박사',
                  text: 'EU ETS 1단계(2005-2007)에서는 총 20억 톤의 배출권이 무료 할당되었습니다. 하지만 과다 할당으로 탄소가격이 폭락하는 문제가 발생했어요.'
                },
                {
                  timestamp: '06:30',
                  speaker: '김환경 박사',
                  text: 'EU ETS 2단계(2008-2012)에서는 할당량을 8% 감축하고, 경매 비율을 늘렸습니다. 항공업계도 포함되었죠.'
                },
                {
                  timestamp: '07:15',
                  speaker: '김환경 박사',
                  text: '현재 EU ETS 4단계(2021-2030)에서는 연간 2.2%씩 총 배출한도를 줄이고 있습니다. 2030년까지 43% 감축이 목표입니다.',
                  emphasis: true
                },
                {
                  timestamp: '08:00',
                  speaker: '김환경 박사',
                  text: '글로벌 탄소시장 현황을 보겠습니다. 2023년 기준 전 세계 탄소시장 규모는 약 909억 달러입니다.'
                },
                {
                  timestamp: '08:45',
                  speaker: '김환경 박사',
                  text: '지역별로 보면 EU ETS가 전체의 87%를 차지하며, 캘리포니아-퀘벡 연계시장이 4%, 중국이 3%를 차지합니다.'
                },
                {
                  timestamp: '09:30',
                  speaker: '김환경 박사',
                  text: '한국의 K-ETS는 2015년 1월 출범했습니다. 아시아 두 번째, 세계에서는 두 번째로 큰 규모입니다.',
                  emphasis: true
                },
                {
                  timestamp: '10:15',
                  speaker: '김환경 박사',
                  text: 'K-ETS 현황을 구체적으로 보면, 685개 업체가 참여하며 국가 총배출량의 70.5%인 연간 6억톤을 관리합니다.'
                },
                {
                  timestamp: '11:00',
                  speaker: '김환경 박사',
                  text: 'K-ETS는 6개 업종을 대상으로 합니다. 전력, 산업, 건물, 교통, 폐기물, 공공기타 부문이죠.'
                },
                {
                  timestamp: '11:45',
                  speaker: '김환경 박사',
                  text: '최근 탄소가격 동향을 보면, EU ETS에서는 톤당 60-100유로 수준을 유지하고 있습니다. K-ETS는 톤당 15,000-30,000원 수준이에요.'
                },
                {
                  timestamp: '12:30',
                  speaker: '김환경 박사',
                  text: '자발적 탄소시장(VCM)도 급성장하고 있습니다. 2023년 기준 20억 달러 규모로, 2030년에는 500억 달러까지 성장할 전망입니다.',
                  emphasis: true
                },
                {
                  timestamp: '13:15',
                  speaker: '김환경 박사',
                  text: '주요 인증기관으로는 Verra(VCS), Gold Standard, American Carbon Registry(ACR), Climate Action Reserve(CAR) 등이 있습니다.'
                },
                {
                  timestamp: '14:00',
                  speaker: '김환경 박사',
                  text: '미래 전망을 보면, Article 6 메커니즘을 통한 국제 탄소시장 연계가 확대될 예정입니다. 2024년부터 본격 가동됩니다.',
                  emphasis: true
                },
                {
                  timestamp: '14:45',
                  speaker: '김환경 박사',
                  text: '정리하면, 탄소배출권은 기후변화 대응의 핵심 도구로서 지속적으로 확대되고 있습니다. 다음 강의에서는 시장 참여자와 거래 구조에 대해 자세히 알아보겠습니다.'
                }
              ]
            }
          },
          {
            id: 2,
            title: '시장 참여자와 거래 구조',
            duration: '12분',
            completed: false,
            instructor: {
              name: '김환경 박사',
              avatar: '👨‍🏫',
              title: '환경경제학 전문가'
            },
            content: {
              type: 'video',
              segments: [
                {
                  timestamp: '00:00',
                  speaker: '김환경 박사',
                  text: '이번 강의에서는 탄소 시장의 복잡한 생태계와 주요 참여자들의 역할에 대해 심도 있게 알아보겠습니다.'
                },
                {
                  timestamp: '00:30',
                  speaker: '김환경 박사',
                  text: '탄소시장은 크게 두 가지로 나뉩니다. 의무시장(Compliance Market)과 자발적시장(Voluntary Market)이죠.',
                  emphasis: true
                },
                {
                  timestamp: '01:15',
                  speaker: '김환경 박사',
                  text: '의무시장에서는 정부가 기업에게 배출한도를 할당하고, 초과분에 대해서는 배출권을 구매하도록 강제합니다.'
                },
                {
                  timestamp: '02:00',
                  speaker: '김환경 박사',
                  text: '자발적시장에서는 기업이나 개인이 자발적으로 탄소상쇄를 위해 크레딧을 구매합니다. ESG 경영이나 넷제로 목표 달성을 위해서죠.'
                },
                {
                  timestamp: '02:45',
                  speaker: '김환경 박사',
                  text: '첫 번째 주요 참여자는 규제기관입니다. 한국에서는 환경부가 K-ETS를 총괄하고, 온실가스종합정보센터(GIR)가 실무를 담당합니다.',
                  emphasis: true
                },
                {
                  timestamp: '03:30',
                  speaker: '김환경 박사',
                  text: '규제기관의 핵심 역할은 배출권 할당계획 수립, MRV(측정·보고·검증) 체계 운영, 그리고 시장 감독입니다.'
                },
                {
                  timestamp: '04:15',
                  speaker: '김환경 박사',
                  text: '두 번째는 의무대상 기업들입니다. 연간 온실가스 배출량이 125,000톤 이상이거나 시설별로 25,000톤 이상인 기업들이 대상이 됩니다.'
                },
                {
                  timestamp: '05:00',
                  speaker: '김환경 박사',
                  text: '의무대상 기업들을 업종별로 보면, 전력업체가 가장 큰 비중을 차지합니다. 한국전력, 한국남동발전 등이 대표적이죠.',
                  emphasis: true
                },
                {
                  timestamp: '05:45',
                  speaker: '김환경 박사',
                  text: '철강업체로는 포스코, 현대제철, 화학업체로는 LG화학, 롯데케미칼, 시멘트업체로는 한라시멘트, 쌍용C&E 등이 참여합니다.'
                },
                {
                  timestamp: '06:30',
                  speaker: '김환경 박사',
                  text: '세 번째는 금융기관입니다. 투자은행, 상업은행, 자산운용사들이 거래 중개, 헤징, 투자 서비스를 제공합니다.'
                },
                {
                  timestamp: '07:15',
                  speaker: '김환경 박사',
                  text: '골드만삭스, JP모건 등 글로벌 투자은행들이 탄소 트레이딩 데스크를 운영하고 있으며, 국내에서는 KB증권, 삼성증권 등이 활발합니다.'
                },
                {
                  timestamp: '08:00',
                  speaker: '김환경 박사',
                  text: '네 번째는 인증기관입니다. VCS를 운영하는 Verra, Gold Standard, CDM을 관리하는 UN 등이 있습니다.',
                  emphasis: true
                },
                {
                  timestamp: '08:45',
                  speaker: '김환경 박사',
                  text: '인증기관은 프로젝트 등록, 모니터링 보고서 검토, 크레딧 발행 등의 역할을 담당합니다. 신뢰성이 생명이죠.'
                },
                {
                  timestamp: '09:30',
                  speaker: '김환경 박사',
                  text: '다섯 번째는 검증기관입니다. DNV, TÜV, SGS 등이 온실가스 배출량과 감축량을 제3자 입장에서 검증합니다.'
                },
                {
                  timestamp: '10:15',
                  speaker: '김환경 박사',
                  text: '여섯 번째는 프로젝트 개발자들입니다. 재생에너지, 산림복원, 메탄가스 포집 등의 감축 프로젝트를 기획하고 운영합니다.'
                },
                {
                  timestamp: '11:00',
                  speaker: '김환경 박사',
                  text: '일곱 번째는 브로커와 거래소입니다. ICE, EEX 같은 글로벌 거래소와 KRX(한국거래소)가 거래 플랫폼을 제공합니다.',
                  emphasis: true
                },
                {
                  timestamp: '11:45',
                  speaker: '김환경 박사',
                  text: '거래 방식을 살펴보면, 장내거래와 장외거래(OTC)로 나뉩니다. K-ETS에서는 현물과 선물거래가 모두 가능합니다.'
                },
                {
                  timestamp: '12:30',
                  speaker: '김환경 박사',
                  text: '가격 결정 메커니즘은 수요와 공급에 의해 결정됩니다. 할당량이 적으면 가격이 오르고, 경기침체로 배출량이 줄면 가격이 내려갑니다.'
                },
                {
                  timestamp: '13:15',
                  speaker: '김환경 박사',
                  text: '마지막으로 개인투자자와 펀드들이 있습니다. 탄소 ETF, ESG 펀드 등을 통해 간접 투자하거나, VCM에서 직접 크레딧을 구매합니다.'
                },
                {
                  timestamp: '14:00',
                  speaker: '김환경 박사',
                  text: '시장의 투명성과 효율성을 위해서는 모든 참여자들의 협력이 필수적입니다. 다음 강의에서는 실전 퀴즈를 통해 이해도를 점검해보겠습니다.',
                  emphasis: true
                }
              ]
            }
          },
          {
            id: 3,
            title: '실전 퀴즈: 기초 지식 확인',
            duration: '8분',
            completed: false,
            instructor: {
              name: '김환경 박사',
              avatar: '👨‍🏫',
              title: '환경경제학 전문가'
            },
            content: {
              type: 'quiz',
              segments: [
                {
                  timestamp: '00:00',
                  speaker: '김환경 박사',
                  text: '자, 이제 지금까지 배운 내용을 퀴즈로 확인해보겠습니다!'
                }
              ],
              quiz: {
                questions: [
                  {
                    id: 1,
                    question: 'K-ETS의 의무대상 기업 기준으로 올바른 것은?',
                    options: [
                      '연간 100,000톤 이상 또는 시설별 20,000톤 이상',
                      '연간 125,000톤 이상 또는 시설별 25,000톤 이상',
                      '연간 150,000톤 이상 또는 시설별 30,000톤 이상',
                      '연간 200,000톤 이상 또는 시설별 50,000톤 이상'
                    ],
                    correct: 1,
                    explanation: 'K-ETS는 연간 온실가스 배출량이 125,000톤 이상이거나 시설별로 25,000톤 이상인 기업을 의무대상으로 합니다.'
                  },
                  {
                    id: 2,
                    question: '2023년 기준 전 세계 탄소시장 규모는 약 얼마입니까?',
                    options: ['500억 달러', '700억 달러', '909억 달러', '1,200억 달러'],
                    correct: 2,
                    explanation: '2023년 기준 전 세계 탄소시장 규모는 약 909억 달러로, 지속적인 성장세를 보이고 있습니다.'
                  },
                  {
                    id: 3,
                    question: 'EU ETS 4단계(2021-2030)에서 연간 총 배출한도 감축률은?',
                    options: ['1.5%', '2.2%', '3.0%', '4.2%'],
                    correct: 1,
                    explanation: 'EU ETS 4단계에서는 연간 2.2%씩 총 배출한도를 줄여 2030년까지 43% 감축을 목표로 합니다.'
                  },
                  {
                    id: 4,
                    question: '교토의정서의 3가지 유연성 메커니즘이 아닌 것은?',
                    options: ['배출권거래제(ET)', '공동이행제도(JI)', '청정개발체제(CDM)', '탄소국경조정제도(CBAM)'],
                    correct: 3,
                    explanation: 'CBAM은 최근 EU에서 도입한 제도이고, 교토의정서의 3가지 메커니즘은 ET, JI, CDM입니다.'
                  },
                  {
                    id: 5,
                    question: '자발적 탄소시장(VCM)의 2030년 예상 규모는?',
                    options: ['100억 달러', '200억 달러', '500억 달러', '1조 달러'],
                    correct: 2,
                    explanation: '자발적 탄소시장은 2023년 20억 달러 규모에서 2030년 500억 달러까지 성장할 것으로 전망됩니다.'
                  },
                  {
                    id: 6,
                    question: 'MRV 체계에서 MRV의 의미는?',
                    options: ['측정·보고·검증', '모니터링·등록·검증', '측정·등록·평가', '모니터링·보고·평가'],
                    correct: 0,
                    explanation: 'MRV는 Measurement(측정), Reporting(보고), Verification(검증)의 약자로 탄소시장의 신뢰성을 보장하는 핵심 체계입니다.'
                  }
                ]
              }
            }
          }
        ]
      },
      '2': {
        id: '2',
        title: 'ESG 투자의 모든 것',
        instructor: '박지속 교수',
        description: 'ESG 원칙과 지속가능한 투자 전략',
        lessons: [
          {
            id: 1,
            title: 'ESG의 개념과 중요성',
            duration: '18분',
            completed: false,
            instructor: {
              name: '박지속 교수',
              avatar: '👩‍🏫',
              title: '지속가능경영 전문가'
            },
            content: {
              type: 'video',
              segments: [
                {
                  timestamp: '00:00',
                  speaker: '박지속 교수',
                  text: '안녕하세요, 박지속 교수입니다. ESG의 개념과 중요성에 대해 알아보겠습니다.'
                },
                {
                  timestamp: '00:30',
                  speaker: '박지속 교수',
                  text: 'ESG는 Environment, Social, Governance의 약자입니다.',
                  emphasis: true
                },
                {
                  timestamp: '01:00',
                  speaker: '박지속 교수',
                  text: '전 세계 ESG 투자 규모는 35조 달러를 넘어섰습니다. 정말 놀라운 성장세죠!'
                }
              ]
            }
          }
        ]
      }
    };

    return courses[id] || courses['1'];
  };

  const course = getCourseData(courseId);
  const lesson = course.lessons[currentLesson];

  // 동영상 재생 시뮬레이션 (실제 강의 시간에 맞춤)
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isPlaying && lesson.content.type === 'video') {
      // 데모용 빠른 속도 (실제 15분을 3분으로 압축)
      const demoSpeed = 5; // 5배속
      const totalDuration = (15 * 60 * 1000) / demoSpeed; // 3분으로 압축
      const updateInterval = totalDuration / 100; // 100단계로 나눔 = 1.8초마다 1% 진행

      interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + 1;

          // 세그먼트 진행
          const segmentProgress = Math.floor((newProgress / 100) * lesson.content.segments.length);
          setCurrentSegment(Math.min(segmentProgress, lesson.content.segments.length - 1));

          if (newProgress >= 100) {
            setIsPlaying(false);
            markLessonComplete(currentLesson);
            return 100;
          }
          return newProgress;
        });
      }, updateInterval); // 9초마다 1% 진행 (실제 강의 속도)
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, lesson.content.type, currentLesson]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const markLessonComplete = (lessonIndex: number) => {
    setCourseProgress(prev => ({
      ...prev,
      [lessonIndex]: true
    }));
  };

  const handleQuizAnswer = (questionId: number, answerIndex: number) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex.toString()
    }));
  };

  const completeQuiz = () => {
    const quizData = lesson.content.quiz;
    let correct = 0;

    quizData.questions.forEach((q: any) => {
      if (parseInt(quizAnswers[q.id]) === q.correct) {
        correct++;
      }
    });

    const score = Math.round((correct / quizData.questions.length) * 100);
    markLessonComplete(currentLesson);
    alert(`퀴즈 완료! 점수: ${score}점 (${correct}/${quizData.questions.length})`);
  };

  // 세그먼트 건너뛰기 (15초 앞으로)
  const skipForward = () => {
    setProgress(prev => {
      const newProgress = Math.min(prev + 15, 100); // 15% 앞으로 (약 2분 15초)
      const segmentProgress = Math.floor((newProgress / 100) * lesson.content.segments.length);
      setCurrentSegment(Math.min(segmentProgress, lesson.content.segments.length - 1));
      return newProgress;
    });
  };

  // 세그먼트 뒤로 가기 (15초 뒤로)
  const skipBackward = () => {
    setProgress(prev => {
      const newProgress = Math.max(prev - 15, 0); // 15% 뒤로 (약 2분 15초)
      const segmentProgress = Math.floor((newProgress / 100) * lesson.content.segments.length);
      setCurrentSegment(Math.min(segmentProgress, lesson.content.segments.length - 1));
      return newProgress;
    });
  };

  const nextLesson = () => {
    if (currentLesson < course.lessons.length - 1) {
      setCurrentLesson(prev => prev + 1);
      setProgress(0);
      setCurrentSegment(0);
      setIsPlaying(false);
    } else {
      const completedLessons = Object.keys(courseProgress).length;
      const totalScore = Math.round((completedLessons / course.lessons.length) * 100);
      onComplete(totalScore);
    }
  };

  const prevLesson = () => {
    if (currentLesson > 0) {
      setCurrentLesson(prev => prev - 1);
      setProgress(0);
      setCurrentSegment(0);
      setIsPlaying(false);
    }
  };

  const renderVideoPlayer = () => {
    const currentSegmentData = lesson.content.segments[currentSegment];

    return (
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* 비디오 플레이어 */}
        <div className="bg-gradient-to-br from-blue-900 to-purple-900 p-8 text-white">
          <div className="max-w-4xl mx-auto">
            {/* 강사 정보 */}
            <div className="flex items-center mb-6">
              <div className="text-6xl mr-4">{lesson.instructor.avatar}</div>
              <div>
                <h3 className="text-xl font-bold">{lesson.instructor.name}</h3>
                <p className="text-blue-200">{lesson.instructor.title}</p>
              </div>
            </div>

            {/* 현재 대화 */}
            <div className="bg-black bg-opacity-30 rounded-lg p-6 mb-6">
              <div className="flex items-start">
                <div className="text-2xl mr-3">{lesson.instructor.avatar}</div>
                <div className="flex-1">
                  <div className="text-sm text-blue-200 mb-1">
                    {currentSegmentData?.timestamp} - {currentSegmentData?.speaker}
                  </div>
                  <p className={`text-lg leading-relaxed ${
                    currentSegmentData?.emphasis ? 'font-semibold text-yellow-300' : ''
                  }`}>
                    {currentSegmentData?.text}
                  </p>
                </div>
                <Volume2 className="w-5 h-5 text-green-400 animate-pulse" />
              </div>
            </div>

            {/* 진도바 */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-blue-200 mb-2">
                <span>진도</span>
                <span>{Math.round(progress)}% ({currentSegment + 1}/{lesson.content.segments.length})</span>
              </div>
              <div className="w-full bg-blue-800 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-green-400 to-blue-400 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* 컨트롤 버튼 */}
            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={skipBackward}
                className="p-3 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all"
                title="15초 뒤로"
              >
                <SkipBack className="w-6 h-6" />
              </button>

              <button
                onClick={handlePlayPause}
                className="p-4 bg-green-500 rounded-full hover:bg-green-600 transition-all transform hover:scale-105"
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8" />
                ) : (
                  <Play className="w-8 h-8" />
                )}
              </button>

              <button
                onClick={skipForward}
                className="p-3 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all"
                title="15초 앞으로"
              >
                <SkipForward className="w-6 h-6" />
              </button>
            </div>

            {/* 재생 속도 및 정보 */}
            <div className="flex justify-between items-center text-sm text-blue-200 mt-4">
              <div>강의 속도: 5배속 (데모용 3분)</div>
              <div>{Math.round((currentSegment + 1) / lesson.content.segments.length * 100)}% 완료</div>
            </div>
          </div>
        </div>

        {/* 강의 스크립트 */}
        <div className="p-6 bg-gray-50">
          <h4 className="font-semibold mb-4">강의 스크립트</h4>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {lesson.content.segments.map((segment, index) => (
              <div
                key={index}
                className={`flex items-start p-3 rounded-lg transition-all ${
                  index === currentSegment
                    ? 'bg-green-100 border border-green-300'
                    : 'bg-white hover:bg-gray-100'
                }`}
              >
                <div className="text-sm text-gray-500 w-16 flex-shrink-0 mr-3">
                  {segment.timestamp}
                </div>
                <div className="flex-1">
                  <p className={`text-sm ${
                    segment.emphasis ? 'font-semibold text-blue-600' : 'text-gray-700'
                  }`}>
                    {segment.text}
                  </p>
                </div>
                {index === currentSegment && isPlaying && (
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse flex-shrink-0"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderQuiz = () => {
    const quizData = lesson.content.quiz;

    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center mb-6">
          <div className="text-4xl mr-4">{lesson.instructor.avatar}</div>
          <div>
            <h3 className="text-xl font-bold">{lesson.title}</h3>
            <p className="text-gray-600">{lesson.instructor.name}</p>
          </div>
        </div>

        <div className="space-y-6">
          {quizData.questions.map((question: any, qIndex: number) => (
            <div key={question.id} className="border border-gray-200 rounded-lg p-6">
              <h4 className="font-semibold text-lg mb-4">Q{qIndex + 1}. {question.question}</h4>

              <div className="space-y-3">
                {question.options.map((option: string, optIndex: number) => (
                  <label
                    key={optIndex}
                    className="flex items-center cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <input
                      type="radio"
                      name={`question_${question.id}`}
                      value={optIndex}
                      onChange={() => handleQuizAnswer(question.id, optIndex)}
                      className="mr-3 w-4 h-4 text-green-600"
                    />
                    <span className="text-gray-800">{option}</span>
                  </label>
                ))}
              </div>

              {quizAnswers[question.id] !== undefined && (
                <div className={`mt-4 p-4 rounded-lg ${
                  parseInt(quizAnswers[question.id]) === question.correct
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-red-50 border border-red-200'
                }`}>
                  <div className="flex items-center mb-2">
                    <div className="text-2xl mr-2">{lesson.instructor.avatar}</div>
                    <p className={`font-medium ${
                      parseInt(quizAnswers[question.id]) === question.correct
                        ? 'text-green-800'
                        : 'text-red-800'
                    }`}>
                      {parseInt(quizAnswers[question.id]) === question.correct ? '✅ 정답입니다!' : '❌ 틀렸어요.'}
                    </p>
                  </div>
                  <p className="text-gray-700 ml-10">{question.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {Object.keys(quizAnswers).length === quizData.questions.length && (
          <div className="mt-8 text-center">
            <button
              onClick={completeQuiz}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium"
            >
              퀴즈 완료
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 헤더 */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-gray-900 mr-6"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            학습센터로 돌아가기
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 사이드바 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-lg font-bold mb-2">{course.title}</h2>
              <p className="text-sm text-gray-600 mb-6">강사: {course.instructor}</p>

              <div className="space-y-3">
                {course.lessons.map((lessonItem, index) => (
                  <div
                    key={lessonItem.id}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      index === currentLesson
                        ? 'bg-green-100 border border-green-300'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                    onClick={() => {
                      setCurrentLesson(index);
                      setProgress(0);
                      setCurrentSegment(0);
                      setIsPlaying(false);
                    }}
                  >
                    <div className="flex items-start">
                      <div className="mr-3 mt-1">
                        {courseProgress[index] ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <div className="w-5 h-5 border-2 border-gray-300 rounded-full"></div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium">{lessonItem.title}</h4>
                        <div className="flex items-center text-xs text-gray-500 mt-1">
                          <Clock className="w-3 h-3 mr-1" />
                          {lessonItem.duration}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 전체 진도 */}
              <div className="mt-6 pt-4 border-t">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>전체 진도</span>
                  <span>{Object.keys(courseProgress).length}/{course.lessons.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(Object.keys(courseProgress).length / course.lessons.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* 메인 콘텐츠 */}
          <div className="lg:col-span-3">
            {lesson.content.type === 'video' ? renderVideoPlayer() : renderQuiz()}

            {/* 네비게이션 */}
            <div className="flex justify-between mt-8">
              <button
                onClick={prevLesson}
                disabled={currentLesson === 0}
                className="flex items-center px-6 py-3 bg-gray-200 text-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
              >
                <SkipBack className="w-4 h-4 mr-2" />
                이전 레슨
              </button>

              <button
                onClick={nextLesson}
                disabled={!courseProgress[currentLesson]}
                className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-700 transition-colors"
              >
                {currentLesson === course.lessons.length - 1 ? (
                  <>
                    <Award className="w-4 h-4 mr-2" />
                    강의 완료
                  </>
                ) : (
                  <>
                    다음 레슨
                    <SkipForward className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}