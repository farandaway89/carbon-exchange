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
                  text: '안녕하세요! 김환경 박사입니다. 오늘은 탄소배출권의 역사와 발전 과정에 대해 알아보겠습니다.',
                },
                {
                  timestamp: '00:30',
                  speaker: '김환경 박사',
                  text: '1997년, 일본 교토에서 중요한 일이 일어났습니다. 바로 교토의정서가 체결된 것이죠.',
                  emphasis: true
                },
                {
                  timestamp: '01:00',
                  speaker: '김환경 박사',
                  text: '이 협정은 온실가스 감축을 위한 국제적 노력의 시작점이었습니다. 특히 시장 메커니즘을 통한 감축이라는 혁신적 아이디어를 도입했죠.'
                },
                {
                  timestamp: '01:45',
                  speaker: '김환경 박사',
                  text: '2005년에는 유럽연합 배출권거래제, 즉 EU ETS가 출범했습니다. 이는 세계 최초의 대규모 탄소 시장이었어요.',
                  emphasis: true
                },
                {
                  timestamp: '02:30',
                  speaker: '김환경 박사',
                  text: '현재 전 세계 탄소 시장 규모는 연간 약 1조 달러에 달합니다. 정말 놀라운 성장이죠!'
                },
                {
                  timestamp: '03:00',
                  speaker: '김환경 박사',
                  text: '우리나라도 2015년부터 K-ETS를 도입하여 아시아 최대 규모의 탄소 시장을 운영하고 있습니다.'
                },
                {
                  timestamp: '03:30',
                  speaker: '김환경 박사',
                  text: '700여 개 기업이 참여하며, 국가 온실가스 배출량의 약 70%를 관리하고 있어요. 이는 정말 대단한 성과입니다!',
                  emphasis: true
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
                  text: '이번에는 탄소 시장의 주요 참여자들에 대해 알아보겠습니다.'
                },
                {
                  timestamp: '00:30',
                  speaker: '김환경 박사',
                  text: '첫 번째는 정부 기관입니다. 배출권 할당과 규제를 담당하죠.',
                  emphasis: true
                },
                {
                  timestamp: '01:00',
                  speaker: '김환경 박사',
                  text: '두 번째는 기업들입니다. 의무적 참여 또는 자발적 참여를 통해 시장에 참여합니다.'
                },
                {
                  timestamp: '01:30',
                  speaker: '김환경 박사',
                  text: '세 번째는 금융기관이에요. 거래 중개와 투자 역할을 담당합니다.',
                  emphasis: true
                },
                {
                  timestamp: '02:00',
                  speaker: '김환경 박사',
                  text: '네 번째는 인증기관입니다. 크레딧 검증 및 발행을 담당하죠.'
                },
                {
                  timestamp: '02:30',
                  speaker: '김환경 박사',
                  text: '마지막으로 개인투자자들이 있습니다. 포트폴리오 다각화 목적으로 참여하고 있어요.',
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
                    question: '교토의정서가 체결된 연도는?',
                    options: ['1995년', '1997년', '2000년', '2005년'],
                    correct: 1,
                    explanation: '교토의정서는 1997년에 체결되어 탄소배출권 거래제도의 기초를 마련했습니다.'
                  },
                  {
                    id: 2,
                    question: 'EU ETS가 시작된 연도는?',
                    options: ['2003년', '2005년', '2008년', '2010년'],
                    correct: 1,
                    explanation: 'EU ETS는 2005년에 시작되어 세계 최초의 대규모 탄소 시장이 되었습니다.'
                  },
                  {
                    id: 3,
                    question: '한국의 K-ETS가 관리하는 국가 온실가스 배출량 비율은?',
                    options: ['50%', '60%', '70%', '80%'],
                    correct: 2,
                    explanation: 'K-ETS는 국가 온실가스 배출량의 약 70%를 관리하고 있습니다.'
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

  // 동영상 재생 시뮬레이션
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isPlaying && lesson.content.type === 'video') {
      interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + 2;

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
      }, 300); // 0.3초마다 업데이트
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
            <div className="flex justify-center space-x-6">
              <button
                onClick={prevLesson}
                disabled={currentLesson === 0}
                className="p-3 bg-white bg-opacity-20 rounded-full disabled:opacity-50 hover:bg-opacity-30 transition-all"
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
                onClick={nextLesson}
                disabled={currentLesson === course.lessons.length - 1}
                className="p-3 bg-white bg-opacity-20 rounded-full disabled:opacity-50 hover:bg-opacity-30 transition-all"
              >
                <SkipForward className="w-6 h-6" />
              </button>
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