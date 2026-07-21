import { useState, useEffect } from 'react';
import { Layout } from "@/components/layout/Layout";
import { useCurriculumData } from "../hooks/useCurriculumData";
import { 
  EducationalTrack, 
  ContentStatus, 
  ProgramCompetency,
  Lesson, 
  Unit, 
  Curriculum, 
  VocabularyItem, 
  InteractiveActivity, 
  CaseStudy, 
  AssessmentQuestion,
  LearningTargets
} from "../types/curriculum";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import { GlassCard } from "@/components/ui/GlassCard";
import { 
  Plus, 
  Trash2, 
  Copy, 
  Layers, 
  Eye, 
  Edit, 
  ChevronUp, 
  ChevronDown, 
  Download, 
  Upload, 
  Search, 
  Filter, 
  BookOpen, 
  Clock, 
  Tag, 
  FileText, 
  Printer, 
  Save, 
  History, 
  Info, 
  AlertTriangle, 
  Check, 
  ChevronRight,
  Sparkles,
  Lock,
  ArrowRight,
  Grid,
  TrendingUp,
  Play,
  Tv,
  X,
  ArrowLeft,
  Award
} from "lucide-react";

export default function CurriculumPage() {
  const {
    curricula,
    programs,
    loading,
    addCurriculum,
    updateCurriculum,
    deleteCurriculum,
    addUnit,
    updateUnit,
    deleteUnit,
    moveUnit,
    addLesson,
    updateLesson,
    deleteLesson,
    moveLesson,
    duplicateLesson,
    duplicateAndAdaptLesson,
    exportToJson,
    importFromJsonString,
    triggerMarkdownDownload
  } = useCurriculumData();

  // Navigation & Workspace State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'workspace' | 'mapping' | 'search'>('dashboard');
  const [selectedCurriculumId, setSelectedCurriculumId] = useState<string>('');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('');
  const [lessonViewMode, setLessonViewMode] = useState<'author' | 'teaching'>('author');

  // Slideshow Player State
  const [isSlideshowActive, setIsSlideshowActive] = useState(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showPresenterNotes, setShowPresenterNotes] = useState(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTrack, setFilterTrack] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterTag, setFilterTag] = useState<string>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [filterFormat, setFilterFormat] = useState<string>('all');
  const [filterAgeGroup, setFilterAgeGroup] = useState<string>('all');

  // Forms / Modals state
  const [newCurriculumOpen, setNewCurriculumOpen] = useState(false);
  const [newUnitOpen, setNewUnitOpen] = useState(false);
  const [newLessonOpen, setNewLessonOpen] = useState(false);
  const [adaptLessonOpen, setAdaptLessonOpen] = useState(false);
  const [newRevisionOpen, setNewRevisionOpen] = useState(false);

  // New Curriculum form values
  const [newCurrName, setNewCurrName] = useState('');
  const [newCurrDesc, setNewCurrDesc] = useState('');
  const [newCurrAudience, setNewCurrAudience] = useState<EducationalTrack>('High school');
  const [newCurrTags, setNewCurrTags] = useState('');
  const [newCurrNotes, setNewCurrNotes] = useState('');

  // New Unit form values
  const [newUnitTitle, setNewUnitTitle] = useState('');
  const [newUnitDesc, setNewUnitDesc] = useState('');

  // New Lesson form values
  const [newLessonTitle, setNewLessonTitle] = useState('');
  const [newLessonLevel, setNewLessonLevel] = useState<EducationalTrack>('High school');

  // Adapt Lesson form values
  const [adaptTrack, setAdaptTrack] = useState<EducationalTrack>('High school');
  const [adaptAgeGroup, setAdaptAgeGroup] = useState('15-18 years');
  const [adaptVersion, setAdaptVersion] = useState('1.1.0');

  // Revision log form values
  const [revMessage, setRevMessage] = useState('');
  const [revVersionBump, setRevVersionBump] = useState('');

  // Editing Lesson State (cloned when loaded, saved back)
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [lessonChangeDescription, setLessonChangeDescription] = useState('Updated lesson contents.');

  // Temp addition inputs for Structured Learning Targets
  const [newKnowledge, setNewKnowledge] = useState('');
  const [newSkill, setNewSkill] = useState('');
  const [newJudgment, setNewJudgment] = useState('');
  const [newApplication, setNewApplication] = useState('');
  const [newReflection, setNewReflection] = useState('');

  // Other temp addition fields
  const [newKeyConcept, setNewKeyConcept] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [newVocabWord, setNewVocabWord] = useState('');
  const [newVocabDef, setNewVocabDef] = useState('');
  const [newMaterial, setNewMaterial] = useState('');
  const [newResource, setNewResource] = useState('');
  const [newExample, setNewExample] = useState('');
  const [newDebate, setNewDebate] = useState('');
  const [newReflectionPrompt, setNewReflectionPrompt] = useState('');
  const [newMisconception, setNewMisconception] = useState('');
  const [newExtension, setNewExtension] = useState('');
  const [newEnrichment, setNewEnrichment] = useState('');
  const [newConnection, setNewConnection] = useState('');
  
  // Interactive Activity Form
  const [newActTitle, setNewActTitle] = useState('');
  const [newActInst, setNewActInst] = useState('');
  const [newActDur, setNewActDur] = useState('15 minutes');
  
  // Case Study Form
  const [newCsTitle, setNewCsTitle] = useState('');
  const [newCsDesc, setNewCsDesc] = useState('');
  const [newCsPrompt, setNewCsPrompt] = useState('');

  // Assessment Question Form
  const [newAqQuest, setNewAqQuest] = useState('');
  const [newAqAnsCSV, setNewAqAnsCSV] = useState('');
  const [newAqCorrect, setNewAqCorrect] = useState('');
  const [newAqRubric, setNewAqRubric] = useState('');

  // JSON Import trigger
  const handleJsonImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (importFromJsonString(result)) {
        // Reset selections
        setSelectedCurriculumId('');
        setSelectedUnitId('');
        setSelectedLessonId('');
        setEditingLesson(null);
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // clear input
  };

  // Find active selections
  const activeCurriculum = curricula.find(c => c.id === selectedCurriculumId);
  const activeUnit = activeCurriculum?.units.find(u => u.id === selectedUnitId);
  const activeLesson = activeUnit?.lessons.find(l => l.id === selectedLessonId);

  // Sync state when active lesson changes
  useEffect(() => {
    if (activeLesson) {
      setEditingLesson(JSON.parse(JSON.stringify(activeLesson))); // deep clone
    } else {
      setEditingLesson(null);
    }
  }, [selectedLessonId, selectedUnitId, selectedCurriculumId, curricula]);

  // Set default curriculum if none selected on workspace/mapping view
  useEffect(() => {
    if ((activeTab === 'workspace' || activeTab === 'mapping') && !selectedCurriculumId && curricula.length > 0) {
      setSelectedCurriculumId(curricula[0].id);
    }
  }, [activeTab, selectedCurriculumId, curricula]);

  // Defined Program Competencies List
  const programCompetencies: ProgramCompetency[] = [
    'Understanding AI systems',
    'Evaluating evidence',
    'Recognizing bias and limitations',
    'Understanding privacy and data',
    'Reasoning about ethical tradeoffs',
    'Participating in informed public discussion',
    'Understanding governance and accountability',
    'Communicating about technology responsibly'
  ];

  // Derived dashboard metrics
  const totalCurricula = curricula.length;
  let totalUnits = 0;
  let totalLessons = 0;
  const levelDistribution: Record<string, number> = {};
  const statusDistribution: Record<string, number> = { draft: 0, 'under review': 0, approved: 0, archived: 0 };
  const allTags = new Set<string>();
  const recentlyEdited: { lesson: Lesson; unit: Unit; curriculum: Curriculum; date: string }[] = [];

  // Track counts per competency
  const competencyCounts: Record<ProgramCompetency, number> = {
    'Understanding AI systems': 0,
    'Evaluating evidence': 0,
    'Recognizing bias and limitations': 0,
    'Understanding privacy and data': 0,
    'Reasoning about ethical tradeoffs': 0,
    'Participating in informed public discussion': 0,
    'Understanding governance and accountability': 0,
    'Communicating about technology responsibly': 0
  };

  curricula.forEach(curr => {
    curr.units.forEach(unit => {
      totalUnits++;
      unit.lessons.forEach(lesson => {
        totalLessons++;
        
        // Distribution track
        levelDistribution[lesson.educationalLevel] = (levelDistribution[lesson.educationalLevel] || 0) + 1;
        
        // Distribution status
        statusDistribution[lesson.status] = (statusDistribution[lesson.status] || 0) + 1;
        
        // Accumulate tags
        lesson.tags.forEach(tag => allTags.add(tag));

        // Accumulate competencies
        if (lesson.competencies) {
          lesson.competencies.forEach(comp => {
            if (comp in competencyCounts) {
              competencyCounts[comp]++;
            }
          });
        }

        // Recently edited accumulator
        const latestRevision = lesson.revisionHistory[lesson.revisionHistory.length - 1];
        if (latestRevision) {
          recentlyEdited.push({
            lesson,
            unit,
            curriculum: curr,
            date: latestRevision.timestamp
          });
        }
      });
    });
  });

  // Sort recently edited descending
  recentlyEdited.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Filtered lessons list for search tab
  const allFlattenedLessons: { lesson: Lesson; unit: Unit; curriculum: Curriculum }[] = [];
  curricula.forEach(curr => {
    curr.units.forEach(unit => {
      unit.lessons.forEach(lesson => {
        allFlattenedLessons.push({ lesson, unit, curriculum: curr });
      });
    });
  });

  const allAgeGroups = Array.from(new Set(allFlattenedLessons.map(x => x.lesson.targetAgeGroup).filter(Boolean)));

  const filteredLessonsList = allFlattenedLessons.filter(({ lesson, curriculum }) => {
    const matchesSearch = 
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      lesson.keyConcepts.some(c => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
      lesson.instructionalExplanation.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTrack = filterTrack === 'all' || lesson.educationalLevel === filterTrack;
    const matchesStatus = filterStatus === 'all' || lesson.status === filterStatus;
    const matchesTag = filterTag === 'all' || lesson.tags.includes(filterTag);
    const matchesDifficulty = filterDifficulty === 'all' || lesson.difficulty === filterDifficulty;
    const matchesFormat = filterFormat === 'all' || lesson.format === filterFormat;
    const matchesAgeGroup = filterAgeGroup === 'all' || lesson.targetAgeGroup === filterAgeGroup;

    return matchesSearch && matchesTrack && matchesStatus && matchesTag && matchesDifficulty && matchesFormat && matchesAgeGroup;
  });

  // Slideshow keyboard navigation and state helpers
  useEffect(() => {
    if (!isSlideshowActive || !editingLesson) return;
    const slides = getSlides(editingLesson);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (currentSlideIndex < slides.length - 1) {
          setCurrentSlideIndex(prev => prev + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentSlideIndex > 0) {
          setCurrentSlideIndex(prev => prev - 1);
        }
      } else if (e.key === 'Escape') {
        setIsSlideshowActive(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSlideshowActive, currentSlideIndex, editingLesson]);

  const getSlides = (lesson: Lesson) => {
    if (!lesson) return [];
    const slides: any[] = [];
    
    // Slide 1: Intro
    slides.push({
      type: 'intro',
      title: lesson.title,
      level: lesson.educationalLevel,
      duration: lesson.estimatedDuration,
      difficulty: lesson.difficulty,
      questions: lesson.essentialQuestions || [],
      targets: lesson.learningObjectives || {}
    });

    // Slide 2: Vocab
    if (lesson.vocabulary && lesson.vocabulary.length > 0) {
      slides.push({
        type: 'vocabulary',
        items: lesson.vocabulary
      });
    }

    // Slide 3: Content
    slides.push({
      type: 'content',
      content: lesson.instructionalExplanation
    });

    // Slide 4: Activities
    if (lesson.interactiveActivities && lesson.interactiveActivities.length > 0) {
      lesson.interactiveActivities.forEach((act, i) => {
        slides.push({
          type: 'activity',
          activity: act,
          index: i + 1
        });
      });
    }

    // Slide 5: Cases
    if (lesson.caseStudies && lesson.caseStudies.length > 0) {
      lesson.caseStudies.forEach((cs, i) => {
        slides.push({
          type: 'case_study',
          case: cs,
          index: i + 1
        });
      });
    }

    // Slide 6: Quiz
    if (lesson.assessmentQuestions && lesson.assessmentQuestions.length > 0) {
      slides.push({
        type: 'quiz',
        questions: lesson.assessmentQuestions
      });
    }

    // Slide 7: Portfolio Artifact
    if (lesson.portfolioArtifactName) {
      slides.push({
        type: 'portfolio',
        artifactName: lesson.portfolioArtifactName,
        artifactDescription: lesson.portfolioArtifactDescription,
        format: lesson.instructionalFormat
      });
    }

    // Slide 8: Outro
    slides.push({
      type: 'outro',
      reflections: lesson.reflectionQuestions || [],
      extensions: lesson.extensionActivities || []
    });

    return slides;
  };

  // Helper to extract URLs from text for launching external tools
  const extractUrl = (text: string): string | null => {
    const match = text.match(/https?:\/\/[^\s]+/g);
    return match ? match[0].replace(/[.,);]+$/, '') : null;
  };

  // Helper to save current editing lesson
  const saveLessonEdits = () => {
    if (!editingLesson || !selectedCurriculumId || !selectedUnitId || !selectedLessonId) return;

    updateLesson(
      selectedCurriculumId,
      selectedUnitId,
      selectedLessonId,
      editingLesson,
      lessonChangeDescription
    );

    toast({
      title: 'Changes Saved',
      description: `"${editingLesson.title}" has been successfully updated with a new revision log.`,
    });
  };

  // Helper to trigger manual revision record creation
  const handleAddManualRevision = () => {
    if (!editingLesson) return;
    
    const updatedHistory = [...editingLesson.revisionHistory, {
      id: `rev-${Date.now()}`,
      timestamp: new Date().toISOString(),
      author: 'Internal Curriculum Dev',
      changeDescription: revMessage,
      version: revVersionBump || editingLesson.version
    }];

    const nextLessonState = {
      ...editingLesson,
      version: revVersionBump || editingLesson.version,
      revisionHistory: updatedHistory
    };

    setEditingLesson(nextLessonState);

    updateLesson(
      selectedCurriculumId,
      selectedUnitId,
      selectedLessonId,
      nextLessonState,
      `Manual Version Bump: ${revMessage}`
    );

    setRevMessage('');
    setRevVersionBump('');
    setNewRevisionOpen(false);
    toast({
      title: 'Revision Logged',
      description: 'The manual version update has been recorded.',
    });
  };

  const handleCreateCurriculum = () => {
    if (!newCurrName) return;

    const tagsArray = newCurrName ? newCurrTags.split(',').map(t => t.trim()).filter(Boolean) : [];
    
    const newCurr = addCurriculum({
      programId: 'p-1', // Default internal program
      name: newCurrName,
      description: newCurrDesc,
      targetAudience: newCurrAudience,
      version: '1.0.0',
      status: 'draft',
      tags: tagsArray,
      internalNotes: newCurrNotes
    });

    setSelectedCurriculumId(newCurr.id);
    setSelectedUnitId('');
    setSelectedLessonId('');
    setNewCurrName('');
    setNewCurrDesc('');
    setNewCurrTags('');
    setNewCurrNotes('');
    setNewCurriculumOpen(false);
    setActiveTab('workspace');
  };

  const handleCreateUnit = () => {
    if (!newUnitTitle || !selectedCurriculumId) return;
    addUnit(selectedCurriculumId, newUnitTitle, newUnitDesc);
    setNewUnitTitle('');
    setNewUnitDesc('');
    setNewUnitOpen(false);
  };

  const handleCreateLesson = () => {
    if (!newLessonTitle || !selectedCurriculumId || !selectedUnitId) return;
    addLesson(selectedCurriculumId, selectedUnitId, newLessonTitle, newLessonLevel);
    setNewLessonTitle('');
    setNewLessonOpen(false);
  };

  const handleAdaptLesson = () => {
    if (!selectedCurriculumId || !selectedUnitId || !selectedLessonId) return;
    duplicateAndAdaptLesson(
      selectedCurriculumId,
      selectedUnitId,
      selectedLessonId,
      adaptTrack,
      adaptAgeGroup,
      adaptVersion
    );
    setAdaptLessonOpen(false);
  };

  // Helper to remove item from array in editing lesson state
  const removeFromArrayField = <T,>(field: keyof Lesson, index: number) => {
    if (!editingLesson) return;
    const array = editingLesson[field] as T[];
    const nextArray = [...array];
    nextArray.splice(index, 1);
    
    setEditingLesson({
      ...editingLesson,
      [field]: nextArray
    });
  };

  // Helper to append item to array in editing lesson state
  const appendToStringArrayField = (field: keyof Lesson, val: string, setter: (s: string) => void) => {
    if (!editingLesson || !val.trim()) return;
    const array = (editingLesson[field] as string[]) || [];
    setEditingLesson({
      ...editingLesson,
      [field]: [...array, val.trim()]
    });
    setter('');
  };

  // Helper to append learning objective dimension
  const appendObjectiveTarget = (dimension: keyof LearningTargets, value: string, setter: (s: string) => void) => {
    if (!editingLesson || !value.trim()) return;
    const currentTargets = editingLesson.learningObjectives || { knowledge: [], skills: [], judgment: [], application: [], reflection: [] };
    const currentList = currentTargets[dimension] || [];
    
    setEditingLesson({
      ...editingLesson,
      learningObjectives: {
        ...currentTargets,
        [dimension]: [...currentList, value.trim()]
      }
    });
    setter('');
  };

  // Helper to remove learning objective dimension
  const removeObjectiveTarget = (dimension: keyof LearningTargets, index: number) => {
    if (!editingLesson) return;
    const currentTargets = editingLesson.learningObjectives || { knowledge: [], skills: [], judgment: [], application: [], reflection: [] };
    const currentList = [...(currentTargets[dimension] || [])];
    currentList.splice(index, 1);

    setEditingLesson({
      ...editingLesson,
      learningObjectives: {
        ...currentTargets,
        [dimension]: currentList
      }
    });
  };

  // Helper to toggle program competency association
  const toggleCompetencyMapping = (comp: ProgramCompetency) => {
    if (!editingLesson) return;
    const list = editingLesson.competencies || [];
    const nextList = list.includes(comp)
      ? list.filter(c => c !== comp)
      : [...list, comp];

    setEditingLesson({
      ...editingLesson,
      competencies: nextList
    });
  };

  const addVocabItem = () => {
    if (!editingLesson || !newVocabWord.trim() || !newVocabDef.trim()) return;
    const list = editingLesson.vocabulary || [];
    setEditingLesson({
      ...editingLesson,
      vocabulary: [...list, { word: newVocabWord.trim(), definition: newVocabDef.trim() }]
    });
    setNewVocabWord('');
    setNewVocabDef('');
  };

  const addActivityItem = () => {
    if (!editingLesson || !newActTitle.trim() || !newActInst.trim()) return;
    const list = editingLesson.interactiveActivities || [];
    setEditingLesson({
      ...editingLesson,
      interactiveActivities: [...list, {
        title: newActTitle.trim(),
        instructions: newActInst.trim(),
        duration: newActDur.trim()
      }]
    });
    setNewActTitle('');
    setNewActInst('');
    setNewActDur('15 minutes');
  };

  const addCaseStudyItem = () => {
    if (!editingLesson || !newCsTitle.trim() || !newCsDesc.trim()) return;
    const list = editingLesson.caseStudies || [];
    setEditingLesson({
      ...editingLesson,
      caseStudies: [...list, {
        title: newCsTitle.trim(),
        description: newCsDesc.trim(),
        discussionPrompt: newCsPrompt.trim()
      }]
    });
    setNewCsTitle('');
    setNewCsDesc('');
    setNewCsPrompt('');
  };

  const addAssessmentItem = () => {
    if (!editingLesson || !newAqQuest.trim()) return;
    const list = editingLesson.assessmentQuestions || [];
    const answers = newAqAnsCSV ? newAqAnsCSV.split(',').map(a => a.trim()).filter(Boolean) : undefined;
    
    setEditingLesson({
      ...editingLesson,
      assessmentQuestions: [...list, {
        question: newAqQuest.trim(),
        answers,
        correctAnswer: newAqCorrect.trim() || undefined,
        rubric: newAqRubric.trim() || undefined
      }]
    });
    setNewAqQuest('');
    setNewAqAnsCSV('');
    setNewAqCorrect('');
    setNewAqRubric('');
  };

  const handlePrint = () => {
    window.print();
  };

  const formatTimestamp = (isoString: string) => {
    try {
      const d = new Date(isoString);
      return `${d.toLocaleDateString()} at ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } catch {
      return isoString;
    }
  };

  const educationalTracks: EducationalTrack[] = [
    'Elementary school',
    'Middle school',
    'High school',
    'University students',
    'Adult/community education',
    'Educators and facilitators',
    'Advanced policy and technology audiences'
  ];

  return (
    <Layout>
      <div className="section-container pb-24 relative print-hide">
        {/* Decorative subtle backdrop glows */}
        <div className="absolute top-[5%] left-[10%] w-[40vw] h-[40vw] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[5%] w-[40vw] h-[40vw] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Admin Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-white/5 pb-8 relative z-10 pt-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-4">
              <Lock className="w-3 h-3" /> INTERNAL STAFF PLATFORM
            </div>
            <h1 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white flex items-center gap-3">
              Curriculum <span className="text-gradient">Manager</span>
            </h1>
            <p className="text-muted-foreground text-sm mt-2 max-w-2xl">
              Design, audit, and trace educational competencies under TruthInTech's AI integrity and democratic technology frameworks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button 
              variant="outline" 
              onClick={exportToJson}
              className="bg-white/5 hover:bg-white/10 border-white/10 text-white rounded-full flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Backup Database
            </Button>
            
            <label className="cursor-pointer">
              <span className="inline-flex items-center justify-center h-10 px-4 py-2 text-sm font-medium transition-colors rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10">
                <Upload className="w-4 h-4 mr-2" /> Load JSON
              </span>
              <input 
                type="file" 
                accept=".json" 
                onChange={handleJsonImport} 
                className="hidden" 
              />
            </label>

            <Dialog open={newCurriculumOpen} onOpenChange={setNewCurriculumOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-white rounded-full flex items-center gap-2">
                  <Plus className="w-4 h-4" /> New Curriculum
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-popover border border-white/10 text-white max-w-lg">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">Create Curriculum</DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    Initialize a new curriculum under the TruthInTech Academy framework.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/90">Curriculum Name</label>
                    <Input 
                      placeholder="e.g. Algorithmic Integrity and Democracy"
                      value={newCurrName}
                      onChange={(e) => setNewCurrName(e.target.value)}
                      className="bg-white/5 border-white/10 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/90">Description</label>
                    <Textarea 
                      placeholder="Scope and purpose of this syllabus..."
                      value={newCurrDesc}
                      onChange={(e) => setNewCurrDesc(e.target.value)}
                      className="bg-white/5 border-white/10 text-white min-h-[80px]"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/90">Primary Target Track</label>
                      <Select 
                        value={newCurrAudience} 
                        onValueChange={(val) => setNewCurrAudience(val as EducationalTrack)}
                      >
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                          <SelectValue placeholder="Select educational level" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border border-white/10 text-white">
                          {educationalTracks.map(t => (
                            <SelectItem key={t} value={t}>{t}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/90">Tags (comma-separated)</label>
                      <Input 
                        placeholder="Ethics, Algorithms, Policy"
                        value={newCurrTags}
                        onChange={(e) => setNewCurrTags(e.target.value)}
                        className="bg-white/5 border-white/10 text-white"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/90">Internal Administrative Notes</label>
                    <Textarea 
                      placeholder="Editorial workflows, revision notes..."
                      value={newCurrNotes}
                      onChange={(e) => setNewCurrNotes(e.target.value)}
                      className="bg-white/5 border-white/10 text-white min-h-[60px]"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button 
                    variant="ghost" 
                    onClick={() => setNewCurriculumOpen(false)}
                    className="hover:bg-white/5 text-white"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleCreateCurriculum}
                    className="bg-primary hover:bg-primary/90 text-white"
                    disabled={!newCurrName}
                  >
                    Initialize
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/10 mb-8 relative z-10">
          <button
            onClick={() => { setActiveTab('dashboard'); }}
            className={`px-6 py-3 font-semibold text-sm border-b-2 transition-all ${
              activeTab === 'dashboard'
                ? 'border-primary text-white bg-white/5'
                : 'border-transparent text-muted-foreground hover:text-white hover:bg-white/5'
            }`}
          >
            Syllabus Insights
          </button>
          <button
            onClick={() => { setActiveTab('workspace'); }}
            className={`px-6 py-3 font-semibold text-sm border-b-2 transition-all ${
              activeTab === 'workspace'
                ? 'border-primary text-white bg-white/5'
                : 'border-transparent text-muted-foreground hover:text-white hover:bg-white/5'
            }`}
          >
            Authoring Workspace
          </button>
          <button
            onClick={() => { setActiveTab('mapping'); }}
            className={`px-6 py-3 font-semibold text-sm border-b-2 transition-all ${
              activeTab === 'mapping'
                ? 'border-primary text-white bg-white/5'
                : 'border-transparent text-muted-foreground hover:text-white hover:bg-white/5'
            }`}
          >
            Competency Mapping Grid
          </button>
          <button
            onClick={() => { setActiveTab('search'); }}
            className={`px-6 py-3 font-semibold text-sm border-b-2 transition-all ${
              activeTab === 'search'
                ? 'border-primary text-white bg-white/5'
                : 'border-transparent text-muted-foreground hover:text-white hover:bg-white/5'
            }`}
          >
            Search & Filters
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground text-sm font-mono">LOADING SECURE DATABASES...</p>
          </div>
        )}

        {/* TABS CONTENTS */}
        {!loading && (
          <>
            {/* 1. DASHBOARD INSIGHTS TAB */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8 relative z-10">
                {/* Metric Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <GlassCard className="p-6 border-white/5 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase font-mono tracking-widest text-muted-foreground mb-1">Total Curricula</p>
                        <h3 className="text-3xl font-black text-white">{totalCurricula}</h3>
                      </div>
                      <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
                        <Layers className="w-6 h-6" />
                      </div>
                    </div>
                  </GlassCard>

                  <GlassCard className="p-6 border-white/5 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase font-mono tracking-widest text-muted-foreground mb-1">Total Units</p>
                        <h3 className="text-3xl font-black text-white">{totalUnits}</h3>
                      </div>
                      <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                        <BookOpen className="w-6 h-6" />
                      </div>
                    </div>
                  </GlassCard>

                  <GlassCard className="p-6 border-white/5 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase font-mono tracking-widest text-muted-foreground mb-1">Total Lessons</p>
                        <h3 className="text-3xl font-black text-white">{totalLessons}</h3>
                      </div>
                      <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                        <FileText className="w-6 h-6" />
                      </div>
                    </div>
                  </GlassCard>

                  <GlassCard className="p-6 border-white/5 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase font-mono tracking-widest text-muted-foreground mb-1">Approved Syllabus</p>
                        <h3 className="text-3xl font-black text-white">
                          {statusDistribution.approved} <span className="text-xs text-muted-foreground font-normal">/ {totalLessons}</span>
                        </h3>
                      </div>
                      <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400">
                        <Check className="w-6 h-6" />
                      </div>
                    </div>
                  </GlassCard>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Stats & Breakdown */}
                  <div className="lg:col-span-1 space-y-6">
                    <GlassCard className="p-6 border-white/5 bg-black/20">
                      <h4 className="font-bold text-white mb-6 border-b border-white/5 pb-2 text-sm uppercase tracking-wider flex items-center gap-2">
                        <Filter className="w-4 h-4 text-emerald-400" /> Syllabus By Level
                      </h4>
                      <div className="space-y-4">
                        {educationalTracks.map(track => {
                          const count = levelDistribution[track] || 0;
                          const percent = totalLessons > 0 ? (count / totalLessons) * 100 : 0;
                          return (
                            <div key={track} className="space-y-1">
                              <div className="flex justify-between text-xs font-medium">
                                <span className="text-white/80 truncate max-w-[200px]">{track}</span>
                                <span className="text-white font-mono">{count}</span>
                              </div>
                              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${percent}%` }} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </GlassCard>

                    <GlassCard className="p-6 border-white/5 bg-black/20">
                      <h4 className="font-bold text-white mb-6 border-b border-white/5 pb-2 text-sm uppercase tracking-wider flex items-center gap-2">
                        <Info className="w-4 h-4 text-emerald-400" /> Editorial Status
                      </h4>
                      <div className="space-y-3">
                        {Object.entries(statusDistribution).map(([status, count]) => {
                          let badgeColor = 'bg-slate-900 border-slate-700 text-slate-400';
                          if (status === 'approved') badgeColor = 'bg-emerald-950/60 border-emerald-500/20 text-emerald-400';
                          if (status === 'under review') badgeColor = 'bg-amber-950/60 border-amber-500/20 text-amber-400';
                          if (status === 'draft') badgeColor = 'bg-blue-950/60 border-blue-500/20 text-blue-400';
                          if (status === 'archived') badgeColor = 'bg-red-950/60 border-red-500/20 text-red-400';

                          return (
                            <div key={status} className="flex justify-between items-center text-sm">
                              <Badge className={`${badgeColor} capitalize px-2.5 py-0.5 border`}>{status}</Badge>
                              <span className="font-mono text-white/80">{count} lessons</span>
                            </div>
                          );
                        })}
                      </div>
                    </GlassCard>
                  </div>

                  {/* Right Column: Recently Updated */}
                  <div className="lg:col-span-2 space-y-6">
                    <GlassCard className="p-6 border-white/5 bg-black/20">
                      <h4 className="font-bold text-white mb-6 border-b border-white/5 pb-2 text-sm uppercase tracking-wider flex items-center gap-2">
                        <History className="w-4 h-4 text-emerald-400" /> Recent Updates Log
                      </h4>
                      {recentlyEdited.length === 0 ? (
                        <p className="text-muted-foreground text-sm text-center py-10">No recent updates logged in this database.</p>
                      ) : (
                        <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2 scrollbar-hide">
                          {recentlyEdited.slice(0, 6).map(({ lesson, unit, curriculum, date }, idx) => {
                            const latestRev = lesson.revisionHistory[lesson.revisionHistory.length - 1];
                            return (
                              <div 
                                key={idx} 
                                className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors flex justify-between items-start gap-4"
                              >
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold text-white hover:text-emerald-400 cursor-pointer" onClick={() => {
                                      setSelectedCurriculumId(curriculum.id);
                                      setSelectedUnitId(unit.id);
                                      setSelectedLessonId(lesson.id);
                                      setActiveTab('workspace');
                                    }}>
                                      {lesson.title}
                                    </span>
                                    <span className="text-[10px] font-mono bg-white/10 px-1.5 py-0.5 rounded text-white/60">
                                      v{lesson.version}
                                    </span>
                                  </div>
                                  <p className="text-xs text-muted-foreground font-mono">
                                    {curriculum.name.substring(0, 45)}... &raquo; {unit.title}
                                  </p>
                                  <p className="text-xs text-emerald-400 font-light mt-1 italic">
                                    &ldquo;{latestRev?.changeDescription || 'No description'}&rdquo; - {latestRev?.author}
                                  </p>
                                </div>
                                <div className="text-[10px] text-muted-foreground font-mono whitespace-nowrap pt-1">
                                  {formatTimestamp(date)}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </GlassCard>


                  </div>
                </div>
              </div>
            )}

            {/* 2. AUTHORING WORKSPACE */}
            {activeTab === 'workspace' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 items-start">
                
                {/* Explorer Tree Column - Left 4 cols */}
                <div className="lg:col-span-4 space-y-6">
                  <GlassCard className="p-5 border-white/5 bg-black/20">
                    <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-2">
                      <h3 className="font-bold text-white uppercase text-sm tracking-wider flex items-center gap-2">
                        <Layers className="w-4 h-4 text-emerald-400" /> Curriculum Explorer
                      </h3>
                      {selectedCurriculumId && (
                        <Dialog open={newUnitOpen} onOpenChange={setNewUnitOpen}>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="ghost" className="h-8 px-2 text-xs text-emerald-400 hover:text-emerald-300">
                              <Plus className="w-3.5 h-3.5 mr-1" /> Add Unit
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-popover border border-white/10 text-white max-w-md">
                            <DialogHeader>
                              <DialogTitle className="text-xl font-bold">Add Curriculum Unit</DialogTitle>
                              <DialogDescription className="text-muted-foreground">
                                Create a new container to bundle sequential lesson modules.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-2">
                              <div className="space-y-2">
                                <label className="text-sm font-bold text-white/90">Unit Title</label>
                                <Input 
                                  placeholder="e.g. Unit 1: Introduction to Data Networks"
                                  value={newUnitTitle}
                                  onChange={(e) => setNewUnitTitle(e.target.value)}
                                  className="bg-white/5 border-white/10 text-white"
                                />
                              </div>
                              <div className="space-y-2">
                                <label className="text-sm font-bold text-white/90">Unit Description Summary</label>
                                <Textarea 
                                  placeholder="Describe the topics and key takeaways covered in this section..."
                                  value={newUnitDesc}
                                  onChange={(e) => setNewUnitDesc(e.target.value)}
                                  className="bg-white/5 border-white/10 text-white min-h-[80px]"
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button variant="ghost" onClick={() => setNewUnitOpen(false)} className="text-white hover:bg-white/5">Cancel</Button>
                              <Button onClick={handleCreateUnit} className="bg-primary hover:bg-primary/90 text-white" disabled={!newUnitTitle}>Add Unit</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>

                    {/* Curricula Selection Dropdown */}
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-xs uppercase font-mono text-muted-foreground">Select Active Curriculum</label>
                        <Select 
                          value={selectedCurriculumId}
                          onValueChange={(val) => {
                            setSelectedCurriculumId(val);
                            setSelectedUnitId('');
                            setSelectedLessonId('');
                          }}
                        >
                          <SelectTrigger className="bg-white/5 border-white/10 text-white">
                            <SelectValue placeholder="No Curriculum Available" />
                          </SelectTrigger>
                          <SelectContent className="bg-popover border border-white/10 text-white">
                            {curricula.map(c => (
                              <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Display Units and Lessons of selected curriculum */}
                      {activeCurriculum ? (
                        <div className="space-y-4 pt-4 border-t border-white/5 max-h-[500px] overflow-y-auto pr-1 scrollbar-hide">
                          {activeCurriculum.units.length === 0 ? (
                            <p className="text-xs text-muted-foreground italic py-4 text-center">No units found in this curriculum. Click "Add Unit" to start.</p>
                          ) : (
                            activeCurriculum.units.map((unit) => (
                              <div key={unit.id} className="p-3 rounded-lg border border-white/5 bg-black/40 space-y-3">
                                {/* Unit Header with controls */}
                                <div className="flex justify-between items-start gap-2">
                                  <div className="space-y-0.5">
                                    <h4 className="text-xs font-bold text-white/95 leading-tight">{unit.title}</h4>
                                    <p className="text-[10px] text-muted-foreground leading-normal line-clamp-1">{unit.description}</p>
                                  </div>
                                  
                                  {/* Unit Move Actions */}
                                  <div className="flex gap-0.5 shrink-0">
                                    <Button 
                                      size="icon" 
                                      variant="ghost" 
                                      className="h-6 w-6 text-muted-foreground hover:text-white"
                                      onClick={() => moveUnit(activeCurriculum.id, unit.id, 'up')}
                                      disabled={unit.order === 1}
                                    >
                                      <ChevronUp className="w-3.5 h-3.5" />
                                    </Button>
                                    <Button 
                                      size="icon" 
                                      variant="ghost" 
                                      className="h-6 w-6 text-muted-foreground hover:text-white"
                                      onClick={() => moveUnit(activeCurriculum.id, unit.id, 'down')}
                                      disabled={unit.order === activeCurriculum.units.length}
                                    >
                                      <ChevronDown className="w-3.5 h-3.5" />
                                    </Button>
                                    <Button 
                                      size="icon" 
                                      variant="ghost" 
                                      className="h-6 w-6 text-red-400 hover:text-red-300 hover:bg-red-950/20"
                                      onClick={() => deleteUnit(activeCurriculum.id, unit.id)}
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </Button>
                                  </div>
                                </div>

                                {/* Lessons inside Unit */}
                                <div className="space-y-1.5 pl-2 border-l border-white/10">
                                  {unit.lessons.map(lesson => (
                                    <div 
                                      key={lesson.id}
                                      onClick={() => {
                                        setSelectedUnitId(unit.id);
                                        setSelectedLessonId(lesson.id);
                                      }}
                                      className={`p-2 rounded flex justify-between items-center text-xs cursor-pointer transition-all ${
                                        selectedLessonId === lesson.id 
                                          ? 'bg-primary/25 border border-primary/45 text-white font-medium' 
                                          : 'bg-white/5 border border-transparent text-muted-foreground hover:text-white hover:bg-white/10'
                                      }`}
                                    >
                                      <span className="truncate max-w-[170px]">{lesson.title}</span>
                                      
                                      {/* Lesson controls */}
                                      <div 
                                        className="flex gap-0.5" 
                                        onClick={(e) => e.stopPropagation()} // Prevent selecting row
                                      >
                                        <Button 
                                          size="icon" 
                                          variant="ghost" 
                                          className="h-5 w-5 text-muted-foreground hover:text-white"
                                          onClick={() => moveLesson(activeCurriculum.id, unit.id, lesson.id, 'up')}
                                          disabled={lesson.order === 1}
                                        >
                                          <ChevronUp className="w-3 h-3" />
                                        </Button>
                                        <Button 
                                          size="icon" 
                                          variant="ghost" 
                                          className="h-5 w-5 text-muted-foreground hover:text-white"
                                          onClick={() => moveLesson(activeCurriculum.id, unit.id, lesson.id, 'down')}
                                          disabled={lesson.order === unit.lessons.length}
                                        >
                                          <ChevronDown className="w-3 h-3" />
                                        </Button>
                                        <Button 
                                          size="icon" 
                                          variant="ghost" 
                                          className="h-5 w-5 text-muted-foreground hover:text-white"
                                          onClick={() => duplicateLesson(activeCurriculum.id, unit.id, lesson.id)}
                                          title="Duplicate Lesson"
                                        >
                                          <Copy className="w-3.5 h-3.5" />
                                        </Button>
                                        <Button 
                                          size="icon" 
                                          variant="ghost" 
                                          className="h-5 w-5 text-red-400 hover:text-red-300"
                                          onClick={() => deleteLesson(activeCurriculum.id, unit.id, lesson.id)}
                                        >
                                          <Trash2 className="w-3 h-3" />
                                        </Button>
                                      </div>
                                    </div>
                                  ))}
                                  
                                  {/* Add Lesson Button */}
                                  <Button 
                                    size="sm" 
                                    variant="ghost" 
                                    className="w-full text-left justify-start h-8 px-2 text-[10px] text-muted-foreground hover:text-white hover:bg-white/5"
                                    onClick={() => {
                                      setSelectedUnitId(unit.id);
                                      setNewLessonOpen(true);
                                    }}
                                  >
                                    <Plus className="w-3 h-3 mr-1" /> Add Lesson Plan
                                  </Button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      ) : (
                        <p className="text-xs text-muted-foreground text-center py-6">Select a curriculum to view modules.</p>
                      )}
                    </div>
                  </GlassCard>

                  {/* Quick Guide */}
                  <GlassCard className="p-4 border-white/5 bg-black/40 text-xs text-muted-foreground space-y-2">
                    <p className="font-bold text-white flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Pedagogical Mapping</p>
                    <p className="leading-relaxed">
                      Every lesson represents multiple targets of learning (**Knowledge**, **Skills**, **Judgment**, **Application**, and **Reflection**) and links directly to program-level competencies.
                    </p>
                  </GlassCard>
                </div>

                {/* Lesson Workspace - Right 8 cols */}
                <div className="lg:col-span-8 space-y-6">
                  {editingLesson ? (
                    <div className="space-y-6">
                      
                      {/* Workspace Controls Header */}
                      <GlassCard className="p-4 border-white/5 bg-black/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <Button
                            onClick={() => setLessonViewMode('author')}
                            variant={lessonViewMode === 'author' ? 'default' : 'ghost'}
                            size="sm"
                            className={`rounded-full ${lessonViewMode === 'author' ? 'bg-primary text-white' : 'text-muted-foreground'}`}
                          >
                            <Edit className="w-3.5 h-3.5 mr-1" /> Author Mode
                          </Button>
                          <Button
                            onClick={() => setLessonViewMode('teaching')}
                            variant={lessonViewMode === 'teaching' ? 'default' : 'ghost'}
                            size="sm"
                            className={`rounded-full ${lessonViewMode === 'teaching' ? 'bg-primary text-white' : 'text-muted-foreground'}`}
                          >
                            <Eye className="w-3.5 h-3.5 mr-1" /> Teaching Mode
                          </Button>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {lessonViewMode === 'author' && (
                            <Button 
                              onClick={saveLessonEdits} 
                              size="sm" 
                              className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center gap-1.5"
                            >
                              <Save className="w-3.5 h-3.5" /> Save Changes
                            </Button>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-white/5 border-white/10 text-white rounded-full flex items-center gap-1.5"
                            onClick={() => triggerMarkdownDownload(editingLesson, activeUnit?.title || '', activeCurriculum?.name || '')}
                          >
                            <Download className="w-3.5 h-3.5" /> MD
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-white/5 border-white/10 text-white rounded-full flex items-center gap-1.5"
                            onClick={handlePrint}
                          >
                            <Printer className="w-3.5 h-3.5" /> Print / PDF
                          </Button>
                          
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-white/5 border-white/10 text-white rounded-full flex items-center gap-1.5"
                            onClick={() => setAdaptLessonOpen(true)}
                          >
                            <Copy className="w-3.5 h-3.5" /> Adapt Version
                          </Button>
                        </div>
                      </GlassCard>

                      {/* WORKSPACE MODE 1: AUTHOR MODE (COMPREHENSIVE EDITOR) */}
                      {lessonViewMode === 'author' && (
                        <div className="space-y-6">
                          
                          {/* Metadata Section */}
                          <GlassCard className="p-6 border-white/5 bg-black/20 space-y-4">
                            <h3 className="font-bold text-white border-b border-white/5 pb-2 text-sm uppercase tracking-wider flex items-center gap-2">
                              <Info className="w-4 h-4 text-emerald-400" /> Lesson Metadata & Details
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-xs text-muted-foreground font-mono">Lesson Title</label>
                                <Input 
                                  value={editingLesson.title}
                                  onChange={(e) => setEditingLesson({ ...editingLesson, title: e.target.value })}
                                  className="bg-white/5 border-white/10 text-white"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-xs text-muted-foreground font-mono">Target Track</label>
                                <Select 
                                  value={editingLesson.educationalLevel} 
                                  onValueChange={(val) => setEditingLesson({ ...editingLesson, educationalLevel: val as EducationalTrack })}
                                >
                                  <SelectTrigger className="bg-white/5 border-white/10 text-white">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-popover border border-white/10 text-white">
                                    {educationalTracks.map(t => (
                                      <SelectItem key={t} value={t}>{t}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-1">
                                <label className="text-xs text-muted-foreground font-mono">Target Age Group</label>
                                <Input 
                                  value={editingLesson.targetAgeGroup}
                                  onChange={(e) => setEditingLesson({ ...editingLesson, targetAgeGroup: e.target.value })}
                                  className="bg-white/5 border-white/10 text-white"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-xs text-muted-foreground font-mono">Estimated Duration</label>
                                <Input 
                                  value={editingLesson.estimatedDuration}
                                  onChange={(e) => setEditingLesson({ ...editingLesson, estimatedDuration: e.target.value })}
                                  className="bg-white/5 border-white/10 text-white"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-xs text-muted-foreground font-mono">Required Prior Knowledge</label>
                                <Input 
                                  value={editingLesson.requiredPriorKnowledge}
                                  onChange={(e) => setEditingLesson({ ...editingLesson, requiredPriorKnowledge: e.target.value })}
                                  className="bg-white/5 border-white/10 text-white"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-xs text-muted-foreground font-mono">Editorial Status</label>
                                <Select 
                                  value={editingLesson.status} 
                                  onValueChange={(val) => setEditingLesson({ ...editingLesson, status: val as ContentStatus })}
                                >
                                  <SelectTrigger className="bg-white/5 border-white/10 text-white">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-popover border border-white/10 text-white">
                                    <SelectItem value="draft">Draft</SelectItem>
                                    <SelectItem value="under review">Under Review</SelectItem>
                                    <SelectItem value="approved">Approved</SelectItem>
                                    <SelectItem value="archived">Archived</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-1">
                                <label className="text-xs text-muted-foreground font-mono">Difficulty</label>
                                <Select 
                                  value={editingLesson.difficulty || 'Beginner'} 
                                  onValueChange={(val) => setEditingLesson({ ...editingLesson, difficulty: val as any })}
                                >
                                  <SelectTrigger className="bg-white/5 border-white/10 text-white">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-popover border border-white/10 text-white">
                                    <SelectItem value="Beginner">Beginner</SelectItem>
                                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                                    <SelectItem value="Advanced">Advanced</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-1">
                                <label className="text-xs text-muted-foreground font-mono">Format</label>
                                <Select 
                                  value={editingLesson.format || 'Lecture'} 
                                  onValueChange={(val) => setEditingLesson({ ...editingLesson, format: val as any })}
                                >
                                  <SelectTrigger className="bg-white/5 border-white/10 text-white">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-popover border border-white/10 text-white">
                                    <SelectItem value="Lecture">Lecture</SelectItem>
                                    <SelectItem value="Workshop">Workshop</SelectItem>
                                    <SelectItem value="Discussion">Discussion</SelectItem>
                                    <SelectItem value="Lab">Lab</SelectItem>
                                    <SelectItem value="Seminar">Seminar</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs text-muted-foreground font-mono">Syllabus Tags (separated by comma)</label>
                              <Input 
                                value={editingLesson.tags.join(', ')}
                                onChange={(e) => setEditingLesson({ 
                                  ...editingLesson, 
                                  tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) 
                                })}
                                className="bg-white/5 border-white/10 text-white"
                                placeholder="Ethics, Policy, Algorithms"
                              />
                            </div>
                          </GlassCard>

                          {/* Competency Mapping checkboxes panel */}
                          <GlassCard className="p-6 border-white/5 bg-black/20 space-y-4">
                            <h3 className="font-bold text-white border-b border-white/5 pb-2 text-sm uppercase tracking-wider flex items-center gap-2">
                              <Grid className="w-4 h-4 text-emerald-400" /> Program Competency Alignment
                            </h3>
                            <p className="text-xs text-muted-foreground">Select the program competencies that this specific lesson addresses to populate the curriculum map matrix.</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                              {programCompetencies.map(comp => {
                                const isMapped = editingLesson.competencies?.includes(comp);
                                return (
                                  <button
                                    key={comp}
                                    type="button"
                                    onClick={() => toggleCompetencyMapping(comp)}
                                    className={`p-3 rounded-lg border text-left text-xs transition-all flex items-center justify-between ${
                                      isMapped 
                                        ? 'bg-emerald-950/40 border-emerald-500/40 text-white font-medium' 
                                        : 'bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10 hover:text-white'
                                    }`}
                                  >
                                    <span>{comp}</span>
                                    {isMapped ? (
                                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                                    ) : (
                                      <span className="w-4 h-4 rounded-full border border-white/20 shrink-0" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </GlassCard>

                          {/* Interactive Segment Forms - Tabbed for 21 fields */}
                          <GlassCard className="p-6 border-white/5 bg-black/20">
                            <h3 className="font-bold text-white border-b border-white/5 pb-2 text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                              <FileText className="w-4 h-4 text-emerald-400" /> Syllabus Delivery Details
                            </h3>

                            <Tabs defaultValue="targets" className="space-y-6">
                              <TabsList className="bg-white/5 border border-white/10 text-muted-foreground flex flex-wrap h-auto p-1 overflow-x-auto scrollbar-hide">
                                <TabsTrigger value="targets" className="data-[state=active]:bg-primary data-[state=active]:text-white text-xs">1. Learning Targets</TabsTrigger>
                                <TabsTrigger value="explanation" className="data-[state=active]:bg-primary data-[state=active]:text-white text-xs">2. Explanations</TabsTrigger>
                                <TabsTrigger value="activities" className="data-[state=active]:bg-primary data-[state=active]:text-white text-xs">3. Activities</TabsTrigger>
                                <TabsTrigger value="assessments" className="data-[state=active]:bg-primary data-[state=active]:text-white text-xs">4. Evaluation</TabsTrigger>
                                <TabsTrigger value="instructor" className="data-[state=active]:bg-primary data-[state=active]:text-white text-xs">5. Instructor</TabsTrigger>
                                <TabsTrigger value="flagship" className="data-[state=active]:bg-primary data-[state=active]:text-white text-xs">6. Flagship</TabsTrigger>
                              </TabsList>

                              {/* TAB 1: STRUCTURED LEARNING TARGETS */}
                              <TabsContent value="targets" className="space-y-6 focus:outline-none">
                                <div className="p-4 rounded-xl border border-white/5 bg-black/40 text-xs text-muted-foreground mb-4">
                                  <p className="font-bold text-white mb-1">Pedagogical Alignment Rules</p>
                                  To ensure this lesson does not become a mere "page of information", establish concrete outcomes across these five dimensions of learning.
                                </div>

                                {/* 1. Knowledge */}
                                <div className="space-y-3">
                                  <label className="text-sm font-bold text-white flex justify-between items-center">
                                    <span>Knowledge Objectives</span>
                                    <span className="text-xs font-mono text-emerald-400">What they should understand</span>
                                  </label>
                                  <div className="flex gap-2">
                                    <Input 
                                      value={newKnowledge} 
                                      onChange={(e) => setNewKnowledge(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white flex-1"
                                      placeholder="Add knowledge target (e.g. Understand the difference between AGI and Narrow AI)..."
                                    />
                                    <Button onClick={() => appendObjectiveTarget('knowledge', newKnowledge, setNewKnowledge)} className="bg-primary text-white">Add</Button>
                                  </div>
                                  <div className="space-y-1.5">
                                    {(editingLesson.learningObjectives?.knowledge || []).map((o, idx) => (
                                      <div key={idx} className="flex justify-between items-center text-xs p-2 rounded bg-white/5 border border-white/5">
                                        <span className="text-white/85">{o}</span>
                                        <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeObjectiveTarget('knowledge', idx)}>
                                          <Trash2 className="w-3 h-3" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* 2. Skills */}
                                <div className="space-y-3">
                                  <label className="text-sm font-bold text-white flex justify-between items-center">
                                    <span>Skills Outcomes</span>
                                    <span className="text-xs font-mono text-emerald-400">What they should be able to do</span>
                                  </label>
                                  <div className="flex gap-2">
                                    <Input 
                                      value={newSkill} 
                                      onChange={(e) => setNewSkill(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white flex-1"
                                      placeholder="Add skill target (e.g. Audit a decision system proxy)..."
                                    />
                                    <Button onClick={() => appendObjectiveTarget('skills', newSkill, setNewSkill)} className="bg-primary text-white">Add</Button>
                                  </div>
                                  <div className="space-y-1.5">
                                    {(editingLesson.learningObjectives?.skills || []).map((o, idx) => (
                                      <div key={idx} className="flex justify-between items-center text-xs p-2 rounded bg-white/5 border border-white/5">
                                        <span className="text-white/85">{o}</span>
                                        <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeObjectiveTarget('skills', idx)}>
                                          <Trash2 className="w-3 h-3" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* 3. Judgment */}
                                <div className="space-y-3">
                                  <label className="text-sm font-bold text-white flex justify-between items-center">
                                    <span>Judgment & Critical Evaluation</span>
                                    <span className="text-xs font-mono text-emerald-400">How they evaluate claims & evidence</span>
                                  </label>
                                  <div className="flex gap-2">
                                    <Input 
                                      value={newJudgment} 
                                      onChange={(e) => setNewJudgment(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white flex-1"
                                      placeholder="Add judgment target (e.g. Evaluate claims about sentient algorithms)..."
                                    />
                                    <Button onClick={() => appendObjectiveTarget('judgment', newJudgment, setNewJudgment)} className="bg-primary text-white">Add</Button>
                                  </div>
                                  <div className="space-y-1.5">
                                    {(editingLesson.learningObjectives?.judgment || []).map((o, idx) => (
                                      <div key={idx} className="flex justify-between items-center text-xs p-2 rounded bg-white/5 border border-white/5">
                                        <span className="text-white/85">{o}</span>
                                        <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeObjectiveTarget('judgment', idx)}>
                                          <Trash2 className="w-3 h-3" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* 4. Application */}
                                <div className="space-y-3">
                                  <label className="text-sm font-bold text-white flex justify-between items-center">
                                    <span>Real-world Application</span>
                                    <span className="text-xs font-mono text-emerald-400">How they apply concept to situations</span>
                                  </label>
                                  <div className="flex gap-2">
                                    <Input 
                                      value={newApplication} 
                                      onChange={(e) => setNewApplication(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white flex-1"
                                      placeholder="Add application target (e.g. Audit an autocomplete recommendation sequence)..."
                                    />
                                    <Button onClick={() => appendObjectiveTarget('application', newApplication, setNewApplication)} className="bg-primary text-white">Add</Button>
                                  </div>
                                  <div className="space-y-1.5">
                                    {(editingLesson.learningObjectives?.application || []).map((o, idx) => (
                                      <div key={idx} className="flex justify-between items-center text-xs p-2 rounded bg-white/5 border border-white/5">
                                        <span className="text-white/85">{o}</span>
                                        <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeObjectiveTarget('application', idx)}>
                                          <Trash2 className="w-3 h-3" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* 5. Reflection */}
                                <div className="space-y-3">
                                  <label className="text-sm font-bold text-white flex justify-between items-center">
                                    <span>Reflection & Implication</span>
                                    <span className="text-xs font-mono text-emerald-400">Consider broad implications</span>
                                  </label>
                                  <div className="flex gap-2">
                                    <Input 
                                      value={newReflection} 
                                      onChange={(e) => setNewReflection(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white flex-1"
                                      placeholder="Add reflection target (e.g. Consider human agency in predictive systems)..."
                                    />
                                    <Button onClick={() => appendObjectiveTarget('reflection', newReflection, setNewReflection)} className="bg-primary text-white">Add</Button>
                                  </div>
                                  <div className="space-y-1.5">
                                    {(editingLesson.learningObjectives?.reflection || []).map((o, idx) => (
                                      <div key={idx} className="flex justify-between items-center text-xs p-2 rounded bg-white/5 border border-white/5">
                                        <span className="text-white/85">{o}</span>
                                        <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeObjectiveTarget('reflection', idx)}>
                                          <Trash2 className="w-3 h-3" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </TabsContent>

                              {/* TAB 2: EXPLANATIONS */}
                              <TabsContent value="explanation" className="space-y-6 focus:outline-none">
                                {/* Key Concepts */}
                                <div className="space-y-3">
                                  <label className="text-sm font-bold text-white">Key Concepts</label>
                                  <div className="flex gap-2">
                                    <Input 
                                      value={newKeyConcept} 
                                      onChange={(e) => setNewKeyConcept(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white flex-1"
                                      placeholder="Add key concept (e.g. Statistical Inference)..."
                                    />
                                    <Button onClick={() => appendToStringArrayField('keyConcepts', newKeyConcept, setNewKeyConcept)} className="bg-primary text-white">Add</Button>
                                  </div>
                                  <div className="flex flex-wrap gap-1.5">
                                    {editingLesson.keyConcepts?.map((concept, i) => (
                                      <Badge key={i} className="bg-white/10 text-white/80 hover:bg-white/25 pr-1 py-1 rounded flex items-center gap-1.5">
                                        <span>{concept}</span>
                                        <span className="cursor-pointer text-red-400 font-bold" onClick={() => removeFromArrayField('keyConcepts', i)}>x</span>
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                {/* Essential Questions */}
                                <div className="space-y-3">
                                  <label className="text-sm font-bold text-white">Essential Questions</label>
                                  <div className="flex gap-2">
                                    <Input 
                                      value={newQuestion} 
                                      onChange={(e) => setNewQuestion(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white flex-1"
                                      placeholder="Add essential question..."
                                    />
                                    <Button onClick={() => appendToStringArrayField('essentialQuestions', newQuestion, setNewQuestion)} className="bg-primary text-white">Add</Button>
                                  </div>
                                  <div className="space-y-1.5">
                                    {editingLesson.essentialQuestions?.map((q, i) => (
                                      <div key={i} className="flex justify-between items-center text-xs p-2 rounded bg-white/5 border border-white/5">
                                        <span className="text-white/80">{q}</span>
                                        <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400 hover:text-red-300" onClick={() => removeFromArrayField('essentialQuestions', i)}>
                                          <Trash2 className="w-3 h-3" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Vocabulary */}
                                <div className="space-y-3">
                                  <label className="text-sm font-bold text-white">Vocabulary Definitions</label>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <Input 
                                      placeholder="Term (e.g. Backpropagation)" 
                                      value={newVocabWord}
                                      onChange={(e) => setNewVocabWord(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white"
                                    />
                                    <div className="flex gap-2">
                                      <Input 
                                        placeholder="Definition..." 
                                        value={newVocabDef}
                                        onChange={(e) => setNewVocabDef(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white flex-1"
                                      />
                                      <Button onClick={addVocabItem} className="bg-primary text-white">Add</Button>
                                    </div>
                                  </div>
                                  <div className="space-y-1.5 max-h-48 overflow-y-auto">
                                    {editingLesson.vocabulary?.map((v, i) => (
                                      <div key={i} className="flex justify-between items-start text-xs p-2 rounded bg-white/5 border border-white/5 gap-2">
                                        <div className="text-white/80">
                                          <strong className="text-emerald-400">{v.word}</strong>: {v.definition}
                                        </div>
                                        <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400 hover:text-red-300 shrink-0" onClick={() => removeFromArrayField('vocabulary', i)}>
                                          <Trash2 className="w-3 h-3" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Instructional Explanation */}
                                <div className="space-y-2">
                                  <label className="text-sm font-bold text-white flex justify-between items-center">
                                    <span>Instructional Explanation</span>
                                    <span className="text-xs font-normal text-muted-foreground">Main lesson core (markdown supported)</span>
                                  </label>
                                  <Textarea 
                                    value={editingLesson.instructionalExplanation}
                                    onChange={(e) => setEditingLesson({ ...editingLesson, instructionalExplanation: e.target.value })}
                                    className="bg-white/5 border-white/10 text-white min-h-[220px] font-sans leading-relaxed"
                                    placeholder="Write detailed pedagogical lectures, code explanations, or concepts here..."
                                  />
                                </div>

                                {/* Real world Examples */}
                                <div className="space-y-3">
                                  <label className="text-sm font-bold text-white">Real-world Examples</label>
                                  <div className="flex gap-2">
                                    <Input 
                                      value={newExample} 
                                      onChange={(e) => setNewExample(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white flex-1"
                                      placeholder="Add real-world instance..."
                                    />
                                    <Button onClick={() => appendToStringArrayField('realWorldExamples', newExample, setNewExample)} className="bg-primary text-white">Add</Button>
                                  </div>
                                  <div className="space-y-1.5">
                                    {editingLesson.realWorldExamples?.map((ex, i) => (
                                      <div key={i} className="flex justify-between items-center text-xs p-2 rounded bg-white/5 border border-white/5">
                                        <span className="text-white/80">{ex}</span>
                                        <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400 hover:text-red-300" onClick={() => removeFromArrayField('realWorldExamples', i)}>
                                          <Trash2 className="w-3 h-3" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </TabsContent>

                              {/* TAB 3: ACTIVITIES & PRACTICE */}
                              <TabsContent value="activities" className="space-y-6 focus:outline-none">
                                {/* Interactive Activities */}
                                <div className="space-y-4">
                                  <label className="text-sm font-bold text-white">Interactive Activities</label>
                                  <div className="p-4 rounded-xl border border-white/5 bg-black/40 space-y-3">
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                      <Input 
                                        placeholder="Activity Title" 
                                        value={newActTitle}
                                        onChange={(e) => setNewActTitle(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white sm:col-span-2"
                                      />
                                      <Input 
                                        placeholder="Duration (e.g. 15m)" 
                                        value={newActDur}
                                        onChange={(e) => setNewActDur(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white"
                                      />
                                    </div>
                                    <Textarea 
                                      placeholder="Provide detailed action instructions..."
                                      value={newActInst}
                                      onChange={(e) => setNewActInst(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white min-h-[60px]"
                                    />
                                    <Button onClick={addActivityItem} className="bg-primary text-white w-full">Add Activity Module</Button>
                                  </div>
                                  <div className="space-y-3">
                                    {editingLesson.interactiveActivities?.map((act, i) => (
                                      <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-1 relative">
                                        <div className="flex justify-between items-center text-xs font-semibold text-emerald-400">
                                          <span>{act.title}</span>
                                          <span className="font-mono text-muted-foreground mr-8">{act.duration}</span>
                                        </div>
                                        <p className="text-xs text-white/80 whitespace-pre-wrap">{act.instructions}</p>
                                        <Button 
                                          variant="ghost" 
                                          size="icon" 
                                          className="absolute top-2 right-2 h-6 w-6 text-red-400 hover:text-red-300"
                                          onClick={() => removeFromArrayField('interactiveActivities', i)}
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Case Studies */}
                                <div className="space-y-4">
                                  <label className="text-sm font-bold text-white">Case Studies</label>
                                  <div className="p-4 rounded-xl border border-white/5 bg-black/40 space-y-3">
                                    <Input 
                                      placeholder="Case Study Title" 
                                      value={newCsTitle}
                                      onChange={(e) => setNewCsTitle(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white"
                                    />
                                    <Textarea 
                                      placeholder="Case Study Description (Real event details)..."
                                      value={newCsDesc}
                                      onChange={(e) => setNewCsDesc(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white min-h-[80px]"
                                    />
                                    <Input 
                                      placeholder="Discussion prompt/question for group review..."
                                      value={newCsPrompt}
                                      onChange={(e) => setNewCsPrompt(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white"
                                    />
                                    <Button onClick={addCaseStudyItem} className="bg-primary text-white w-full">Add Case Study</Button>
                                  </div>
                                  <div className="space-y-3">
                                    {editingLesson.caseStudies?.map((cs, i) => (
                                      <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-2 relative">
                                        <h5 className="text-xs font-bold text-emerald-400">{cs.title}</h5>
                                        <p className="text-xs text-white/80 whitespace-pre-wrap">{cs.description}</p>
                                        <p className="text-xs text-blue-400 italic">Discussion: {cs.discussionPrompt}</p>
                                        <Button 
                                          variant="ghost" 
                                          size="icon" 
                                          className="absolute top-2 right-2 h-6 w-6 text-red-400 hover:text-red-300"
                                          onClick={() => removeFromArrayField('caseStudies', i)}
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </TabsContent>

                              {/* TAB 4: EVALUATION & ASSESSMENT */}
                              <TabsContent value="assessments" className="space-y-6 focus:outline-none">
                                {/* Discussion & Debate Prompts */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="space-y-3">
                                    <label className="text-sm font-bold text-white">Discussion Questions</label>
                                    <div className="flex gap-2">
                                      <Input 
                                        value={newQuestion} 
                                        onChange={(e) => setNewQuestion(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white flex-1"
                                        placeholder="Add discussion query..."
                                      />
                                      <Button onClick={() => appendToStringArrayField('discussionQuestions', newQuestion, setNewQuestion)} className="bg-primary text-white">Add</Button>
                                    </div>
                                    <div className="space-y-1">
                                      {editingLesson.discussionQuestions?.map((dq, i) => (
                                        <div key={i} className="flex justify-between items-center text-xs p-1.5 rounded bg-white/5">
                                          <span className="text-white/80">{dq}</span>
                                          <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeFromArrayField('discussionQuestions', i)}>x</Button>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  <div className="space-y-3">
                                    <label className="text-sm font-bold text-white">Debate Prompts</label>
                                    <div className="flex gap-2">
                                      <Input 
                                        value={newDebate} 
                                        onChange={(e) => setNewDebate(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white flex-1"
                                        placeholder="Add debate topic..."
                                      />
                                      <Button onClick={() => appendToStringArrayField('debatePrompts', newDebate, setNewDebate)} className="bg-primary text-white">Add</Button>
                                    </div>
                                    <div className="space-y-1">
                                      {editingLesson.debatePrompts?.map((dp, i) => (
                                        <div key={i} className="flex justify-between items-center text-xs p-1.5 rounded bg-white/5">
                                          <span className="text-white/80">{dp}</span>
                                          <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeFromArrayField('debatePrompts', i)}>x</Button>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>

                                {/* Reflection Questions */}
                                <div className="space-y-3">
                                  <label className="text-sm font-bold text-white">Reflection Questions</label>
                                  <div className="flex gap-2">
                                    <Input 
                                      value={newReflectionPrompt} 
                                      onChange={(e) => setNewReflectionPrompt(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white flex-1"
                                      placeholder="Add reflection query..."
                                    />
                                    <Button onClick={() => appendToStringArrayField('reflectionQuestions', newReflectionPrompt, setNewReflectionPrompt)} className="bg-primary text-white">Add</Button>
                                  </div>
                                  <div className="space-y-1.5">
                                    {editingLesson.reflectionQuestions?.map((rq, i) => (
                                      <div key={i} className="flex justify-between items-center text-xs p-2 rounded bg-white/5 border border-white/5">
                                        <span className="text-white/80">{rq}</span>
                                        <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400 hover:text-red-300" onClick={() => removeFromArrayField('reflectionQuestions', i)}>
                                          <Trash2 className="w-3 h-3" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Assessment Questions */}
                                <div className="space-y-4">
                                  <label className="text-sm font-bold text-white">Assessment Questions (Measuring Learning Outcomes)</label>
                                  <div className="p-4 rounded-xl border border-white/5 bg-black/40 space-y-3">
                                    <Input 
                                      placeholder="Question text..." 
                                      value={newAqQuest}
                                      onChange={(e) => setNewAqQuest(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white"
                                    />
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                      <Input 
                                        placeholder="Answers (A, B, C, D separated by comma)" 
                                        value={newAqAnsCSV}
                                        onChange={(e) => setNewAqAnsCSV(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white"
                                      />
                                      <Input 
                                        placeholder="Correct Answer Text (optional)" 
                                        value={newAqCorrect}
                                        onChange={(e) => setNewAqCorrect(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white"
                                      />
                                    </div>
                                    <Input 
                                      placeholder="Grading Rubric / Answer Key Details..." 
                                      value={newAqRubric}
                                      onChange={(e) => setNewAqRubric(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white"
                                    />
                                    <Button onClick={addAssessmentItem} className="bg-primary text-white w-full">Add Assessment Module</Button>
                                  </div>
                                  <div className="space-y-3">
                                    {editingLesson.assessmentQuestions?.map((aq, i) => (
                                      <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/5 space-y-2 relative">
                                        <div className="text-xs font-semibold text-white/90">Q{i+1}: {aq.question}</div>
                                        {aq.answers && aq.answers.length > 0 && (
                                          <div className="grid grid-cols-2 gap-1.5 text-xs text-muted-foreground pl-2 font-mono">
                                            {aq.answers.map((ans, idx) => (
                                              <div key={idx}>{String.fromCharCode(65 + idx)}) {ans}</div>
                                            ))}
                                          </div>
                                        )}
                                        {aq.correctAnswer && (
                                          <p className="text-xs text-emerald-400 font-medium">Correct: {aq.correctAnswer}</p>
                                        )}
                                        {aq.rubric && (
                                          <p className="text-[10px] text-muted-foreground italic">Rubric: {aq.rubric}</p>
                                        )}
                                        <Button 
                                          variant="ghost" 
                                          size="icon" 
                                          className="absolute top-2 right-2 h-6 w-6 text-red-400 hover:text-red-300"
                                          onClick={() => removeFromArrayField('assessmentQuestions', i)}
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </TabsContent>

                              {/* TAB 5: INSTRUCTOR GUIDANCE */}
                              <TabsContent value="instructor" className="space-y-6 focus:outline-none">
                                {/* Instructor Guidance */}
                                <div className="space-y-2">
                                  <label className="text-sm font-bold text-white flex justify-between items-center">
                                    <span>Instructor Guidance</span>
                                    <span className="text-xs font-normal text-muted-foreground">Tips for facilitators (markdown supported)</span>
                                  </label>
                                  <Textarea 
                                    value={editingLesson.instructorGuidance}
                                    onChange={(e) => setEditingLesson({ ...editingLesson, instructorGuidance: e.target.value })}
                                    className="bg-white/5 border-white/10 text-white min-h-[140px] font-sans leading-relaxed"
                                    placeholder="Instructor notes, focus instructions, delivery tips..."
                                  />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                  {/* Common Misconceptions */}
                                  <div className="space-y-3">
                                    <label className="text-sm font-bold text-white">Common Misconceptions</label>
                                    <div className="flex gap-2">
                                      <Input 
                                        value={newMisconception} 
                                        onChange={(e) => setNewMisconception(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white flex-1"
                                        placeholder="Add myth & fact..."
                                      />
                                      <Button onClick={() => appendToStringArrayField('commonMisconceptions', newMisconception, setNewMisconception)} className="bg-primary text-white">Add</Button>
                                    </div>
                                    <div className="space-y-1">
                                      {editingLesson.commonMisconceptions?.map((mis, i) => (
                                        <div key={i} className="flex justify-between items-center text-xs p-1.5 rounded bg-white/5">
                                          <span className="text-white/80">{mis}</span>
                                          <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeFromArrayField('commonMisconceptions', i)}>x</Button>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Materials required */}
                                  <div className="space-y-3">
                                    <label className="text-sm font-bold text-white">Materials Required</label>
                                    <div className="flex gap-2">
                                      <Input 
                                        value={newMaterial} 
                                        onChange={(e) => setNewMaterial(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white flex-1"
                                        placeholder="Add required material..."
                                      />
                                      <Button onClick={() => appendToStringArrayField('materialsRequired', newMaterial, setNewMaterial)} className="bg-primary text-white">Add</Button>
                                    </div>
                                    <div className="space-y-1">
                                      {editingLesson.materialsRequired?.map((mat, i) => (
                                        <div key={i} className="flex justify-between items-center text-xs p-1.5 rounded bg-white/5">
                                          <span className="text-white/80">{mat}</span>
                                          <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeFromArrayField('materialsRequired', i)}>x</Button>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Supporting resources */}
                                  <div className="space-y-3">
                                    <label className="text-sm font-bold text-white">Supporting Resources</label>
                                    <div className="flex gap-2">
                                      <Input 
                                        value={newResource} 
                                        onChange={(e) => setNewResource(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white flex-1"
                                        placeholder="Add supporting resource..."
                                      />
                                      <Button onClick={() => appendToStringArrayField('supportingResources', newResource, setNewResource)} className="bg-primary text-white">Add</Button>
                                    </div>
                                    <div className="space-y-1">
                                      {editingLesson.supportingResources?.map((res, i) => (
                                        <div key={i} className="flex justify-between items-center text-xs p-1.5 rounded bg-white/5">
                                          <span className="text-white/80">{res}</span>
                                          <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeFromArrayField('supportingResources', i)}>x</Button>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>

                                {/* Accessibility considerations */}
                                <div className="space-y-2">
                                  <label className="text-sm font-bold text-white">Accessibility Considerations</label>
                                  <Textarea 
                                    value={editingLesson.accessibilityConsiderations}
                                    onChange={(e) => setEditingLesson({ ...editingLesson, accessibilityConsiderations: e.target.value })}
                                    className="bg-white/5 border-white/10 text-white min-h-[60px]"
                                    placeholder="Alternative text, captioning support, physical modifications..."
                                  />
                                </div>

                                {/* Extension Activities */}
                                <div className="space-y-3">
                                  <label className="text-sm font-bold text-white">Extension Activities</label>
                                  <div className="flex gap-2">
                                    <Input 
                                      value={newExtension} 
                                      onChange={(e) => setNewExtension(e.target.value)}
                                      className="bg-white/5 border-white/10 text-white flex-1"
                                      placeholder="Add homework/extension module..."
                                    />
                                    <Button onClick={() => appendToStringArrayField('extensionActivities', newExtension, setNewExtension)} className="bg-primary text-white">Add</Button>
                                  </div>
                                  <div className="space-y-1">
                                    {editingLesson.extensionActivities?.map((ext, i) => (
                                      <div key={i} className="flex justify-between items-center text-xs p-1.5 rounded bg-white/5">
                                        <span className="text-white/80">{ext}</span>
                                        <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeFromArrayField('extensionActivities', i)}>x</Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </TabsContent>

                              {/* TAB 6: FLAGSHIP EDUCATIONAL program PARAMETERS */}
                              <TabsContent value="flagship" className="space-y-6 focus:outline-none">
                                <div className="p-4 rounded-xl border border-white/5 bg-black/40 text-xs text-muted-foreground mb-4">
                                  <p className="font-bold text-white mb-1">Flagship Program Customization</p>
                                  Define advanced lesson parameters: classroom scripts, rotational activities, facilitation guidance, expected outcomes, and regional adaptations.
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground font-mono">Instructional Format Rotation</label>
                                    <Input 
                                      value={editingLesson.instructionalFormat || ''}
                                      onChange={(e) => setEditingLesson({ ...editingLesson, instructionalFormat: e.target.value })}
                                      className="bg-white/5 border-white/10 text-white"
                                      placeholder="e.g. design thinking workshop, mock legislative hearing..."
                                    />
                                  </div>
                                  <div className="space-y-1">
                                    <label className="text-xs text-muted-foreground font-mono">Portfolio Artifact Name</label>
                                    <Input 
                                      value={editingLesson.portfolioArtifactName || ''}
                                      onChange={(e) => setEditingLesson({ ...editingLesson, portfolioArtifactName: e.target.value })}
                                      className="bg-white/5 border-white/10 text-white"
                                      placeholder="e.g. Two-Page Legislative Policy Brief..."
                                    />
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <label className="text-sm font-bold text-white">Portfolio Artifact Guidelines</label>
                                  <Textarea 
                                    value={editingLesson.portfolioArtifactDescription || ''}
                                    onChange={(e) => setEditingLesson({ ...editingLesson, portfolioArtifactDescription: e.target.value })}
                                    className="bg-white/5 border-white/10 text-white min-h-[80px]"
                                    placeholder="Detail how students should compile this final deliverable..."
                                  />
                                </div>

                                <div className="space-y-2">
                                  <label className="text-sm font-bold text-white">Instructor Script</label>
                                  <Textarea 
                                    value={editingLesson.instructorScript || ''}
                                    onChange={(e) => setEditingLesson({ ...editingLesson, instructorScript: e.target.value })}
                                    className="bg-white/5 border-white/10 text-white min-h-[120px] font-sans"
                                    placeholder="Complete script for facilitators..."
                                  />
                                </div>

                                <div className="space-y-2">
                                  <label className="text-sm font-bold text-white">Facilitation Guidance</label>
                                  <Textarea 
                                    value={editingLesson.facilitationGuidance || ''}
                                    onChange={(e) => setEditingLesson({ ...editingLesson, facilitationGuidance: e.target.value })}
                                    className="bg-white/5 border-white/10 text-white min-h-[100px]"
                                    placeholder="Guidance on transitions, timekeeping, and pacing..."
                                  />
                                </div>

                                <div className="space-y-2">
                                  <label className="text-sm font-bold text-white">Classroom Management</label>
                                  <Textarea 
                                    value={editingLesson.classroomManagement || ''}
                                    onChange={(e) => setEditingLesson({ ...editingLesson, classroomManagement: e.target.value })}
                                    className="bg-white/5 border-white/10 text-white min-h-[80px]"
                                    placeholder="Strategies for role-play management or group organization..."
                                  />
                                </div>

                                <div className="space-y-2">
                                  <label className="text-sm font-bold text-white">Printable Student Worksheet</label>
                                  <Textarea 
                                    value={editingLesson.studentWorksheet || ''}
                                    onChange={(e) => setEditingLesson({ ...editingLesson, studentWorksheet: e.target.value })}
                                    className="bg-white/5 border-white/10 text-white min-h-[100px]"
                                    placeholder="Questions and blank lines for student recording..."
                                  />
                                </div>

                                <div className="space-y-2">
                                  <label className="text-sm font-bold text-white">Expected Student Responses / Exemplars</label>
                                  <Textarea 
                                    value={editingLesson.expectedStudentResponses || ''}
                                    onChange={(e) => setEditingLesson({ ...editingLesson, expectedStudentResponses: e.target.value })}
                                    className="bg-white/5 border-white/10 text-white min-h-[80px]"
                                    placeholder="Examples of correct answers or satisfying project outcomes..."
                                  />
                                </div>

                                <div className="space-y-2">
                                  <label className="text-sm font-bold text-white">Local Adaptation Guidelines</label>
                                  <Textarea 
                                    value={editingLesson.localAdaptation || ''}
                                    onChange={(e) => setEditingLesson({ ...editingLesson, localAdaptation: e.target.value })}
                                    className="bg-white/5 border-white/10 text-white min-h-[80px]"
                                    placeholder="How to adapt this to school budgets, regional legal frameworks, or local tech hubs..."
                                  />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  {/* Enrichment Activities */}
                                  <div className="space-y-3">
                                    <label className="text-sm font-bold text-white">Enrichment & Advanced Challenges</label>
                                    <div className="flex gap-2">
                                      <Input 
                                        value={newEnrichment} 
                                        onChange={(e) => setNewEnrichment(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white flex-1"
                                        placeholder="Add enrichment path..."
                                      />
                                      <Button onClick={() => appendToStringArrayField('enrichmentActivities', newEnrichment, setNewEnrichment)} className="bg-primary text-white">Add</Button>
                                    </div>
                                    <div className="space-y-1">
                                      {editingLesson.enrichmentActivities?.map((act, i) => (
                                        <div key={i} className="flex justify-between items-center text-xs p-1.5 rounded bg-white/5">
                                          <span className="text-white/80">{act}</span>
                                          <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeFromArrayField('enrichmentActivities', i)}>x</Button>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  {/* Interdisciplinary Connections */}
                                  <div className="space-y-3">
                                    <label className="text-sm font-bold text-white">Interdisciplinary Connections</label>
                                    <div className="flex gap-2">
                                      <Input 
                                        value={newConnection} 
                                        onChange={(e) => setNewConnection(e.target.value)}
                                        className="bg-white/5 border-white/10 text-white flex-1"
                                        placeholder="Add history, math, civics connections..."
                                      />
                                      <Button onClick={() => appendToStringArrayField('interdisciplinaryConnections', newConnection, setNewConnection)} className="bg-primary text-white">Add</Button>
                                    </div>
                                    <div className="space-y-1">
                                      {editingLesson.interdisciplinaryConnections?.map((conn, i) => (
                                        <div key={i} className="flex justify-between items-center text-xs p-1.5 rounded bg-white/5">
                                          <span className="text-white/80">{conn}</span>
                                          <Button variant="ghost" size="icon" className="h-5 w-5 text-red-400" onClick={() => removeFromArrayField('interdisciplinaryConnections', i)}>x</Button>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </TabsContent>
                            </Tabs>
                          </GlassCard>

                          {/* Internal Notes & Revision History Section */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <GlassCard className="p-6 border-white/5 bg-black/20 space-y-4">
                              <h3 className="font-bold text-white border-b border-white/5 pb-2 text-sm uppercase tracking-wider flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-emerald-400" /> Internal Editorial Notes
                              </h3>
                              <Textarea 
                                value={editingLesson.internalNotes}
                                onChange={(e) => setEditingLesson({ ...editingLesson, internalNotes: e.target.value })}
                                className="bg-white/5 border-white/10 text-white min-h-[140px]"
                                placeholder="These notes are restricted to curriculum developers and are hidden during active classroom presentation in Teaching Mode..."
                              />
                            </GlassCard>

                            <GlassCard className="p-6 border-white/5 bg-black/20 space-y-4">
                              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
                                  <History className="w-4 h-4 text-emerald-400" /> Version History
                                </h3>
                                <Dialog open={newRevisionOpen} onOpenChange={setNewRevisionOpen}>
                                  <DialogTrigger asChild>
                                    <Button size="sm" variant="ghost" className="h-7 text-xs text-emerald-400">
                                      Log Revision
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="bg-popover border border-white/10 text-white max-w-sm">
                                    <DialogHeader>
                                      <DialogTitle className="text-lg font-bold">Log Manual Revision</DialogTitle>
                                      <DialogDescription className="text-muted-foreground">
                                        Formally log a syllabus update and version bump.
                                      </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4 py-2">
                                      <div className="space-y-1">
                                        <label className="text-xs text-muted-foreground">Version Number</label>
                                        <Input 
                                          placeholder={`e.g. 1.0.1 (Current: v${editingLesson.version})`}
                                          value={revVersionBump}
                                          onChange={(e) => setRevVersionBump(e.target.value)}
                                          className="bg-white/5 border-white/10 text-white"
                                        />
                                      </div>
                                      <div className="space-y-1">
                                        <label className="text-xs text-muted-foreground">Revision Log Summary</label>
                                        <Textarea 
                                          placeholder="e.g. Added real world examples on Cambridge Analytica."
                                          value={revMessage}
                                          onChange={(e) => setRevMessage(e.target.value)}
                                          className="bg-white/5 border-white/10 text-white min-h-[80px]"
                                        />
                                      </div>
                                    </div>
                                    <DialogFooter>
                                      <Button variant="ghost" onClick={() => setNewRevisionOpen(false)} className="text-white hover:bg-white/5">Cancel</Button>
                                      <Button onClick={handleAddManualRevision} className="bg-primary hover:bg-primary/90 text-white" disabled={!revMessage}>Save Log</Button>
                                    </DialogFooter>
                                  </DialogContent>
                                </Dialog>
                              </div>

                              <div className="space-y-3 max-h-[140px] overflow-y-auto pr-1">
                                {editingLesson.revisionHistory?.map((rev) => (
                                  <div key={rev.id} className="text-xs border-b border-white/5 pb-2">
                                    <div className="flex justify-between text-[10px] font-mono text-muted-foreground mb-1">
                                      <span>v{rev.version} | {rev.author}</span>
                                      <span>{formatTimestamp(rev.timestamp)}</span>
                                    </div>
                                    <p className="text-white/80">{rev.changeDescription}</p>
                                  </div>
                                ))}
                              </div>
                            </GlassCard>
                          </div>
                        </div>
                      )}

                      {/* WORKSPACE MODE 2: TEACHING MODE (CLEAN PRESENTATION VIEW) */}
                      {lessonViewMode === 'teaching' && (
                        <div className="bg-zinc-950 border border-emerald-500/10 rounded-2xl p-8 md:p-12 text-white space-y-10 selection:bg-emerald-500/20 shadow-[0_0_50px_rgba(5,150,105,0.03)] font-sans">
                          
                          {/* Presentational Header */}
                          <div className="border-b border-zinc-900 pb-6 space-y-4">
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge className="bg-emerald-500/10 border-emerald-500/30 text-emerald-400 uppercase tracking-widest text-[10px] font-mono rounded">
                                {editingLesson.educationalLevel}
                              </Badge>
                              <Badge className="bg-blue-500/10 border-blue-500/30 text-blue-400 uppercase tracking-widest text-[10px] font-mono rounded">
                                {editingLesson.difficulty || 'Beginner'}
                              </Badge>
                              <Badge className="bg-purple-500/10 border-purple-500/30 text-purple-400 uppercase tracking-widest text-[10px] font-mono rounded">
                                {editingLesson.format || 'Lecture'}
                              </Badge>
                              {editingLesson.instructionalFormat && (
                                <Badge className="bg-amber-500/10 border-amber-500/30 text-amber-400 uppercase tracking-widest text-[10px] font-mono rounded">
                                  Format: {editingLesson.instructionalFormat}
                                </Badge>
                              )}
                              <span className="text-xs text-zinc-500 font-mono">Age: {editingLesson.targetAgeGroup}</span>
                              <span className="text-xs text-zinc-500 font-mono">| Duration: {editingLesson.estimatedDuration}</span>
                            </div>

                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                                {editingLesson.title}
                              </h2>
                              <Button 
                                onClick={() => {
                                  setIsSlideshowActive(true);
                                  setCurrentSlideIndex(0);
                                  setSelectedAnswers({});
                                  setQuizSubmitted(false);
                                }}
                                className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold flex items-center gap-2 px-5 py-2.5 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-all hover:scale-[1.03]"
                              >
                                <Play className="w-4 h-4 fill-black" /> Start Classroom Simulation
                              </Button>
                            </div>

                            {editingLesson.requiredPriorKnowledge && (
                              <p className="text-xs text-zinc-400 font-light">
                                <strong>Pre-requisites:</strong> {editingLesson.requiredPriorKnowledge}
                              </p>
                            )}

                            {editingLesson.competencies && editingLesson.competencies.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mt-2">
                                <span className="text-[10px] font-mono text-zinc-500 uppercase">Aligned Competencies:</span>
                                {editingLesson.competencies.map(c => (
                                  <Badge key={c} variant="outline" className="text-[10px] border-zinc-800 text-zinc-400 rounded-sm">
                                    {c}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Multi-Dimensional Learning Outcomes Grid */}
                          <div className="bg-emerald-950/10 border border-emerald-500/10 p-6 rounded-xl space-y-4">
                            <h3 className="font-bold text-emerald-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                              <TrendingUp className="w-4 h-4" /> Multi-Dimensional Learning Outcomes
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                              {/* Knowledge */}
                              {editingLesson.learningObjectives?.knowledge && editingLesson.learningObjectives.knowledge.length > 0 && (
                                <div className="space-y-1">
                                  <h4 className="text-xs font-bold text-white">Knowledge Target (Understand)</h4>
                                  <ul className="list-disc pl-5 text-xs text-zinc-300 space-y-0.5">
                                    {editingLesson.learningObjectives.knowledge.map((o, i) => <li key={i}>{o}</li>)}
                                  </ul>
                                </div>
                              )}
                              
                              {/* Skills */}
                              {editingLesson.learningObjectives?.skills && editingLesson.learningObjectives.skills.length > 0 && (
                                <div className="space-y-1">
                                  <h4 className="text-xs font-bold text-white">Skills Target (Do)</h4>
                                  <ul className="list-disc pl-5 text-xs text-zinc-300 space-y-0.5">
                                    {editingLesson.learningObjectives.skills.map((o, i) => <li key={i}>{o}</li>)}
                                  </ul>
                                </div>
                              )}

                              {/* Judgment */}
                              {editingLesson.learningObjectives?.judgment && editingLesson.learningObjectives.judgment.length > 0 && (
                                <div className="space-y-1">
                                  <h4 className="text-xs font-bold text-white">Critical Judgment Target (Evaluate Claims)</h4>
                                  <ul className="list-disc pl-5 text-xs text-zinc-300 space-y-0.5">
                                    {editingLesson.learningObjectives.judgment.map((o, i) => <li key={i}>{o}</li>)}
                                  </ul>
                                </div>
                              )}

                              {/* Application */}
                              {editingLesson.learningObjectives?.application && editingLesson.learningObjectives.application.length > 0 && (
                                <div className="space-y-1">
                                  <h4 className="text-xs font-bold text-white">Real-world Application Target</h4>
                                  <ul className="list-disc pl-5 text-xs text-zinc-300 space-y-0.5">
                                    {editingLesson.learningObjectives.application.map((o, i) => <li key={i}>{o}</li>)}
                                  </ul>
                                </div>
                              )}

                              {/* Reflection */}
                              {editingLesson.learningObjectives?.reflection && editingLesson.learningObjectives.reflection.length > 0 && (
                                <div className="space-y-1 md:col-span-2 border-t border-zinc-900 pt-3">
                                  <h4 className="text-xs font-bold text-white">Critical Reflection Goal</h4>
                                  <ul className="list-disc pl-5 text-xs text-zinc-300 space-y-0.5">
                                    {editingLesson.learningObjectives.reflection.map((o, i) => <li key={i}>{o}</li>)}
                                  </ul>
                                </div>
                              )}
                            </div>

                            {editingLesson.materialsRequired && editingLesson.materialsRequired.length > 0 && (
                              <div className="pt-3 border-t border-emerald-500/10 text-xs">
                                <span className="font-semibold text-zinc-300">Required Materials:</span>{' '}
                                <span className="text-zinc-400">{editingLesson.materialsRequired.join(', ')}</span>
                              </div>
                            )}

                            {editingLesson.supportingResources && editingLesson.supportingResources.length > 0 && (
                              <div className="pt-3 border-t border-emerald-500/10 text-xs">
                                <span className="font-semibold text-zinc-300">Supporting Resources:</span>{' '}
                                <span className="text-zinc-400">{editingLesson.supportingResources.join(', ')}</span>
                              </div>
                            )}
                          </div>

                          {/* Cumulative Portfolio Artifact Block */}
                          {editingLesson.portfolioArtifactName && (
                            <div className="bg-gradient-to-r from-emerald-950/20 to-blue-950/20 border border-emerald-500/20 p-6 rounded-xl space-y-3 relative overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                              <div className="absolute top-0 right-0 p-3 text-emerald-500/10 select-none pointer-events-none">
                                <Award className="w-24 h-24 stroke-[1]" />
                              </div>
                              <h3 className="font-bold text-amber-400 text-xs uppercase tracking-wider flex items-center gap-1.5">
                                <Award className="w-4 h-4" /> Flagship Portfolio Artifact Deliverable
                              </h3>
                              <div>
                                <h4 className="text-base font-extrabold text-white">{editingLesson.portfolioArtifactName}</h4>
                                <p className="text-xs text-zinc-300 mt-2 leading-relaxed whitespace-pre-wrap">
                                  {editingLesson.portfolioArtifactDescription}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Vocabulary Section */}
                          {editingLesson.vocabulary && editingLesson.vocabulary.length > 0 && (
                            <div className="space-y-3">
                              <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-2 uppercase tracking-wide text-xs">Vocabulary Definitions</h3>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {editingLesson.vocabulary.map((vocab, idx) => (
                                  <div key={idx} className="p-3 bg-zinc-900/50 border border-zinc-900 rounded-lg">
                                    <strong className="text-emerald-400 font-bold block text-sm">{vocab.word}</strong>
                                    <span className="text-xs text-zinc-300 mt-1 block">{vocab.definition}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Core Explanation - Main Delivery */}
                          <div className="space-y-4">
                            <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-2 uppercase tracking-wide text-xs">Instructional Content</h3>
                            <div className="prose prose-invert prose-emerald max-w-none text-sm text-zinc-300 leading-relaxed space-y-4 whitespace-pre-wrap">
                              {editingLesson.instructionalExplanation}
                            </div>
                          </div>

                          {/* Interactive Activities */}
                          {editingLesson.interactiveActivities && editingLesson.interactiveActivities.length > 0 && (
                            <div className="space-y-4">
                              <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-2 uppercase tracking-wide text-xs">Interactive Activities</h3>
                              <div className="space-y-4">
                                {editingLesson.interactiveActivities.map((act, idx) => (
                                  <div key={idx} className="p-6 bg-emerald-950/20 border border-emerald-500/20 rounded-xl space-y-2">
                                    <div className="flex justify-between items-center text-sm font-bold text-emerald-400">
                                      <span>Activity: {act.title}</span>
                                      <span className="font-mono text-xs bg-emerald-500/10 px-2 py-0.5 rounded text-emerald-400">{act.duration}</span>
                                    </div>
                                    <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap">{act.instructions}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Case Studies */}
                          {editingLesson.caseStudies && editingLesson.caseStudies.length > 0 && (
                            <div className="space-y-4">
                              <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-2 uppercase tracking-wide text-xs">Case Study Modules</h3>
                              <div className="space-y-4">
                                {editingLesson.caseStudies.map((cs, idx) => (
                                  <div key={idx} className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl space-y-3">
                                    <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                                      <BookOpen className="w-4 h-4 text-emerald-400" /> {cs.title}
                                    </h4>
                                    <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap">{cs.description}</p>
                                    {cs.discussionPrompt && (
                                      <div className="p-3 bg-zinc-950 border border-zinc-800 rounded text-xs text-blue-400 italic">
                                        <strong>Discussion:</strong> {cs.discussionPrompt}
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Real world examples */}
                          {editingLesson.realWorldExamples && editingLesson.realWorldExamples.length > 0 && (
                            <div className="space-y-3">
                              <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-2 uppercase tracking-wide text-xs">Real-World Examples</h3>
                              <ul className="list-disc pl-5 space-y-2 text-xs text-zinc-300 leading-relaxed">
                                {editingLesson.realWorldExamples.map((ex, idx) => (
                                  <li key={idx}>{ex}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Discussions, debates, and reflection */}
                          {(editingLesson.discussionQuestions?.length > 0 || editingLesson.debatePrompts?.length > 0 || editingLesson.reflectionQuestions?.length > 0) && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-zinc-900 pt-8">
                              {/* Questions */}
                              {editingLesson.discussionQuestions?.length > 0 && (
                                <div className="space-y-3">
                                  <h4 className="font-bold text-emerald-400 text-xs uppercase tracking-wider">Discussion Questions</h4>
                                  <ul className="list-decimal pl-5 space-y-2 text-xs text-zinc-300 leading-relaxed">
                                    {editingLesson.discussionQuestions.map((dq, idx) => (
                                      <li key={idx}>{dq}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {/* Debate prompts */}
                              {editingLesson.debatePrompts?.length > 0 && (
                                <div className="space-y-3">
                                  <h4 className="font-bold text-emerald-400 text-xs uppercase tracking-wider">Debate Prompts</h4>
                                  <ul className="list-decimal pl-5 space-y-2 text-xs text-zinc-300 leading-relaxed">
                                    {editingLesson.debatePrompts.map((dp, idx) => (
                                      <li key={idx}>{dp}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {/* Reflection Questions */}
                              {editingLesson.reflectionQuestions?.length > 0 && (
                                <div className="space-y-3 md:col-span-2 mt-4">
                                  <h4 className="font-bold text-emerald-400 text-xs uppercase tracking-wider">Self-Reflection Prompts</h4>
                                  <ul className="list-disc pl-5 space-y-2 text-xs text-zinc-300 leading-relaxed">
                                    {editingLesson.reflectionQuestions.map((rq, idx) => (
                                      <li key={idx}>{rq}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Assessments */}
                          {editingLesson.assessmentQuestions && editingLesson.assessmentQuestions.length > 0 && (
                            <div className="border-t border-zinc-900 pt-8 space-y-4">
                              <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-2 uppercase tracking-wide text-xs">Exams and Assessment Modules</h3>
                              <div className="space-y-4">
                                {editingLesson.assessmentQuestions.map((aq, idx) => (
                                  <div key={idx} className="p-4 bg-zinc-900/40 border border-zinc-900 rounded-lg space-y-2">
                                    <div className="text-xs font-semibold text-white/95">Question {idx+1}: {aq.question}</div>
                                    {aq.answers && aq.answers.length > 0 && (
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-zinc-400 pl-3">
                                        {aq.answers.map((ans, idx) => (
                                          <div key={idx}>{String.fromCharCode(65 + idx)}) {ans}</div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Student Worksheet & Expected Responses */}
                          {editingLesson.studentWorksheet && (
                            <div className="space-y-4 border-t border-zinc-900 pt-8">
                              <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-2 uppercase tracking-wide text-xs">Printable Student Worksheet</h3>
                              <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-xl space-y-4">
                                <div className="text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed">
                                  {editingLesson.studentWorksheet}
                                </div>
                                {editingLesson.expectedStudentResponses && (
                                  <div className="mt-4 p-4 bg-emerald-950/10 border border-emerald-500/10 rounded text-xs">
                                    <strong className="text-emerald-400 block mb-1">Expected Student Responses & Exemplars:</strong>
                                    <div className="text-zinc-400 whitespace-pre-wrap font-light">{editingLesson.expectedStudentResponses}</div>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Instructor Guidance & Misconceptions Tab (Restricted) */}
                          <div className="border-t border-emerald-950 border-dashed pt-8 space-y-6 bg-emerald-950/5 p-6 rounded-2xl">
                            <div className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-semibold flex items-center gap-1.5">
                              <Lock className="w-3.5 h-3.5" /> FOR INSTRUCTOR EYES ONLY
                            </div>
                            
                            {editingLesson.instructorGuidance && (
                              <div className="space-y-2">
                                <h4 className="text-xs font-bold text-white">Pedagogical Delivery Guidance</h4>
                                <div className="text-xs text-zinc-400 leading-relaxed whitespace-pre-wrap font-light">
                                  {editingLesson.instructorGuidance}
                                </div>
                              </div>
                            )}

                            {editingLesson.commonMisconceptions && editingLesson.commonMisconceptions.length > 0 && (
                              <div className="space-y-2">
                                <h4 className="text-xs font-bold text-white">Common Misconceptions (Myths vs. Facts)</h4>
                                <ul className="list-disc pl-5 space-y-1.5 text-xs text-zinc-400">
                                  {editingLesson.commonMisconceptions.map((m, idx) => (
                                    <li key={idx}>{m}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {editingLesson.accessibilityConsiderations && (
                              <div className="space-y-1.5">
                                <h4 className="text-xs font-bold text-white">Classroom Accessibility Considerations</h4>
                                <p className="text-xs text-zinc-400 leading-relaxed font-light">{editingLesson.accessibilityConsiderations}</p>
                              </div>
                            )}

                            {editingLesson.extensionActivities && editingLesson.extensionActivities.length > 0 && (
                              <div className="space-y-2">
                                <h4 className="text-xs font-bold text-white">Homework & Extended Studies</h4>
                                <ul className="list-disc pl-5 space-y-1 text-xs text-zinc-400">
                                  {editingLesson.extensionActivities.map((ext, idx) => (
                                    <li key={idx}>{ext}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {editingLesson.instructorScript && (
                              <div className="space-y-2 border-t border-zinc-900/50 pt-4">
                                <h4 className="text-xs font-bold text-white flex items-center gap-1.5 text-amber-400">
                                  <Sparkles className="w-3.5 h-3.5" /> Complete Instructor Script
                                </h4>
                                <div className="text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap font-serif italic bg-black/30 p-4 rounded-xl border border-white/5 select-text">
                                  {editingLesson.instructorScript}
                                </div>
                              </div>
                            )}

                            {editingLesson.facilitationGuidance && (
                              <div className="space-y-2 border-t border-zinc-900/50 pt-4">
                                <h4 className="text-xs font-bold text-white">Facilitation Guidance & Pacing</h4>
                                <div className="text-xs text-zinc-400 leading-relaxed whitespace-pre-wrap font-light">
                                  {editingLesson.facilitationGuidance}
                                </div>
                              </div>
                            )}

                            {editingLesson.classroomManagement && (
                              <div className="space-y-2 border-t border-zinc-900/50 pt-4">
                                <h4 className="text-xs font-bold text-white">Classroom Management Strategy</h4>
                                <div className="text-xs text-zinc-400 leading-relaxed whitespace-pre-wrap font-light">
                                  {editingLesson.classroomManagement}
                                </div>
                              </div>
                            )}

                            {editingLesson.localAdaptation && (
                              <div className="space-y-2 border-t border-zinc-900/50 pt-4">
                                <h4 className="text-xs font-bold text-white">Local Adaptability & Contextual Customization</h4>
                                <div className="text-xs text-zinc-400 leading-relaxed whitespace-pre-wrap font-light">
                                  {editingLesson.localAdaptation}
                                </div>
                              </div>
                            )}

                            {editingLesson.interdisciplinaryConnections && editingLesson.interdisciplinaryConnections.length > 0 && (
                              <div className="space-y-2 border-t border-zinc-900/50 pt-4">
                                <h4 className="text-xs font-bold text-white">Interdisciplinary Connections</h4>
                                <ul className="list-disc pl-5 space-y-1 text-xs text-zinc-400">
                                  {editingLesson.interdisciplinaryConnections.map((conn, idx) => (
                                    <li key={idx}>{conn}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {editingLesson.enrichmentActivities && editingLesson.enrichmentActivities.length > 0 && (
                              <div className="space-y-2 border-t border-zinc-900/50 pt-4">
                                <h4 className="text-xs font-bold text-white">Enrichment & Advanced Pathways</h4>
                                <ul className="list-disc pl-5 space-y-1 text-xs text-zinc-400">
                                  {editingLesson.enrichmentActivities.map((act, idx) => (
                                    <li key={idx}>{act}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <GlassCard className="p-12 border-white/5 bg-black/20 text-center space-y-6">
                      <div className="p-4 bg-emerald-500/5 rounded-full border border-emerald-500/10 w-16 h-16 flex items-center justify-center mx-auto text-emerald-400">
                        <BookOpen className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">No Lesson Selected</h3>
                        <p className="text-xs text-muted-foreground max-w-sm mx-auto mt-2">
                          Select a lesson from the explorer tree or browse via Search to begin authoring and review.
                        </p>
                      </div>
                    </GlassCard>
                  )}
                </div>
              </div>
            )}

            {/* 3. COMPETENCY MAPPING GRID TAB */}
            {activeTab === 'mapping' && (
              <div className="space-y-8 relative z-10">
                <GlassCard className="p-6 border-white/5 bg-black/20 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <Grid className="w-5 h-5 text-emerald-400" /> Program Competency Alignment Map
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Audit map of the active curriculum across the 8 core education program competencies. Spot redundancies or coverage gaps where elements require enrichment.
                    </p>
                  </div>

                  {/* Competency Density Audit Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {programCompetencies.map(comp => {
                      const count = competencyCounts[comp];
                      
                      // Compute density classification
                      let densityLabel = 'Balanced';
                      let densityColor = 'bg-emerald-950/60 border-emerald-500/20 text-emerald-400';
                      
                      if (count <= 1) {
                        densityLabel = 'Coverage Gap';
                        densityColor = 'bg-red-950/60 border-red-500/20 text-red-400';
                      } else if (count >= 5) {
                        densityLabel = 'High Concentration';
                        densityColor = 'bg-blue-950/60 border-blue-500/20 text-blue-400';
                      }

                      return (
                        <div key={comp} className="p-4 rounded-xl border border-white/5 bg-white/5 flex flex-col justify-between gap-3">
                          <div className="space-y-1">
                            <span className="font-semibold text-xs text-white leading-tight block">{comp}</span>
                            <span className="text-[10px] text-muted-foreground font-mono">{count} aligned modules</span>
                          </div>
                          <div>
                            <Badge className={`${densityColor} border text-[10px] font-medium px-2 py-0.5 rounded`}>
                              {densityLabel}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Interactive Alignment Matrix Table */}
                  <div className="border border-white/10 rounded-xl overflow-x-auto bg-black/40 scrollbar-hide">
                    {activeCurriculum ? (
                      <table className="w-full border-collapse text-left text-xs min-w-[700px]">
                        <thead>
                          <tr className="border-b border-white/10 bg-white/5 text-muted-foreground font-mono">
                            <th className="p-4 font-semibold text-white">Lesson Modules</th>
                            {programCompetencies.map((comp, idx) => (
                              <th 
                                key={comp} 
                                className="p-4 font-semibold text-center align-middle w-24 leading-tight text-[10px]"
                                title={comp}
                              >
                                C{idx + 1}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {activeCurriculum.units.flatMap(unit => unit.lessons).length === 0 ? (
                            <tr>
                              <td colSpan={9} className="p-8 text-center text-muted-foreground italic">
                                No lessons added to this curriculum yet. Add lessons to populate the alignment grid.
                              </td>
                            </tr>
                          ) : (
                            activeCurriculum.units.flatMap(unit => unit.lessons).map(lesson => (
                              <tr 
                                key={lesson.id} 
                                className="border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors"
                                onClick={() => {
                                  // Find parent unit of lesson
                                  const matchingUnit = activeCurriculum.units.find(u => u.lessons.some(l => l.id === lesson.id));
                                  if (matchingUnit) {
                                    setSelectedUnitId(matchingUnit.id);
                                    setSelectedLessonId(lesson.id);
                                    setActiveTab('workspace');
                                  }
                                }}
                              >
                                <td className="p-4 font-medium text-white max-w-[250px] truncate">
                                  {lesson.title}
                                </td>
                                {programCompetencies.map(comp => {
                                  const isAligned = lesson.competencies?.includes(comp);
                                  return (
                                    <td key={comp} className="p-4 text-center align-middle">
                                      {isAligned ? (
                                        <div className="inline-flex h-5 w-5 bg-emerald-500/10 border border-emerald-500/30 rounded-full items-center justify-center text-emerald-400">
                                          <Check className="w-3 h-3" />
                                        </div>
                                      ) : (
                                        <span className="text-white/10">-</span>
                                      )}
                                    </td>
                                  );
                                })}
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    ) : (
                      <p className="p-6 text-center text-muted-foreground">Select an active curriculum above to view alignment matrix.</p>
                    )}
                  </div>
                  
                  {/* Matrix Key */}
                  <div className="pt-2 border-t border-white/5">
                    <p className="text-[10px] text-muted-foreground uppercase font-mono tracking-wider mb-2">Competencies Key Index</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px] font-mono text-muted-foreground">
                      {programCompetencies.map((comp, idx) => (
                        <div key={comp} className="truncate" title={comp}>
                          <span className="text-emerald-400 font-bold mr-1">C{idx + 1}:</span> {comp}
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </div>
            )}

            {/* 4. SEARCH & FILTERS TAB */}
            {activeTab === 'search' && (
              <div className="space-y-8 relative z-10">
                <GlassCard className="p-6 border-white/5 bg-black/20 space-y-6">
                  {/* Filter controls row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-mono text-muted-foreground">Keyword Search</label>
                      <div className="relative">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search title, objectives..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-9 bg-white/5 border-white/10 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-mono text-muted-foreground">Educational Level</label>
                      <Select value={filterTrack} onValueChange={setFilterTrack}>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border border-white/10 text-white">
                          <SelectItem value="all">All Tracks</SelectItem>
                          {educationalTracks.map(t => (
                            <SelectItem key={t} value={t}>{t}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-mono text-muted-foreground">Editorial Status</label>
                      <Select value={filterStatus} onValueChange={setFilterStatus}>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border border-white/10 text-white">
                          <SelectItem value="all">All Statuses</SelectItem>
                          <SelectItem value="draft">Draft</SelectItem>
                          <SelectItem value="under review">Under Review</SelectItem>
                          <SelectItem value="approved">Approved</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-mono text-muted-foreground">Filter by Tag</label>
                      <Select value={filterTag} onValueChange={setFilterTag}>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border border-white/10 text-white">
                          <SelectItem value="all">All Tags</SelectItem>
                          {Array.from(allTags).map(t => (
                            <SelectItem key={t} value={t}>#{t}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-mono text-muted-foreground">Difficulty</label>
                      <Select value={filterDifficulty} onValueChange={setFilterDifficulty}>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border border-white/10 text-white">
                          <SelectItem value="all">All Difficulties</SelectItem>
                          <SelectItem value="Beginner">Beginner</SelectItem>
                          <SelectItem value="Intermediate">Intermediate</SelectItem>
                          <SelectItem value="Advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-mono text-muted-foreground">Format</label>
                      <Select value={filterFormat} onValueChange={setFilterFormat}>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border border-white/10 text-white">
                          <SelectItem value="all">All Formats</SelectItem>
                          <SelectItem value="Lecture">Lecture</SelectItem>
                          <SelectItem value="Workshop">Workshop</SelectItem>
                          <SelectItem value="Discussion">Discussion</SelectItem>
                          <SelectItem value="Lab">Lab</SelectItem>
                          <SelectItem value="Seminar">Seminar</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase font-mono text-muted-foreground">Age Group</label>
                      <Select value={filterAgeGroup} onValueChange={setFilterAgeGroup}>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                          <SelectValue placeholder="Select age range" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border border-white/10 text-white">
                          <SelectItem value="all">All Age Groups</SelectItem>
                          {allAgeGroups.map(age => (
                            <SelectItem key={age} value={age}>{age}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </GlassCard>

                {/* Filter Results Table */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-white text-sm uppercase tracking-wider font-mono">
                    Search Results ({filteredLessonsList.length})
                  </h3>

                  {filteredLessonsList.length === 0 ? (
                    <GlassCard className="p-12 border-white/5 bg-black/20 text-center">
                      <p className="text-muted-foreground text-sm">No lesson plans match your search filters.</p>
                    </GlassCard>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredLessonsList.map(({ lesson, unit, curriculum }) => {
                        let statusColor = 'bg-slate-900 border-slate-700 text-slate-400';
                        if (lesson.status === 'approved') statusColor = 'bg-emerald-950/60 border-emerald-500/20 text-emerald-400';
                        if (lesson.status === 'under review') statusColor = 'bg-amber-950/60 border-amber-500/20 text-amber-400';
                        if (lesson.status === 'draft') statusColor = 'bg-blue-950/60 border-blue-500/20 text-blue-400';

                        return (
                          <GlassCard 
                            key={lesson.id} 
                            className="p-5 border-white/5 hover:border-white/10 hover:bg-white/5 transition-all flex flex-col justify-between cursor-pointer"
                            onClick={() => {
                              setSelectedCurriculumId(curriculum.id);
                              setSelectedUnitId(unit.id);
                              setSelectedLessonId(lesson.id);
                              setActiveTab('workspace');
                            }}
                          >
                            <div className="space-y-2">
                              <div className="flex justify-between items-start gap-4">
                                <h4 className="font-bold text-white text-base leading-snug group-hover:text-primary">
                                  {lesson.title}
                                </h4>
                                <Badge className={`${statusColor} capitalize border`}>{lesson.status}</Badge>
                              </div>
                              <p className="text-[10px] text-muted-foreground font-mono">
                                {curriculum.name} &raquo; {unit.title}
                              </p>
                              <div className="text-xs text-white/80 line-clamp-2 mt-1">
                                {lesson.instructionalExplanation.replace(/[#*`\-_]/g, '').substring(0, 140)}...
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 mt-4 items-center justify-between">
                              <div className="flex flex-wrap gap-1">
                                {lesson.tags.slice(0, 3).map(t => (
                                  <span key={t} className="text-[10px] text-muted-foreground bg-white/5 px-2 py-0.5 rounded-full">
                                    #{t}
                                  </span>
                                ))}
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="text-[9px] font-mono bg-blue-500/10 text-blue-400 px-1.5 py-0.5 rounded">
                                  {lesson.difficulty || 'Beginner'}
                                </span>
                                <span className="text-[9px] font-mono bg-purple-500/10 text-purple-400 px-1.5 py-0.5 rounded">
                                  {lesson.format || 'Lecture'}
                                </span>
                                <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded">
                                  {lesson.educationalLevel}
                                </span>
                              </div>
                            </div>
                          </GlassCard>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* PRINT-ONLY SECTION (ACTIVATES ON CTRL+P) */}
      {editingLesson && (
        <div className="print-only p-12 bg-white text-black font-sans leading-relaxed text-sm">
          <div className="border-b-2 border-black pb-4 mb-8">
            <h1 className="text-3xl font-bold uppercase tracking-tight text-black">{editingLesson.title}</h1>
            <div className="grid grid-cols-2 gap-4 mt-2 text-xs">
              <div><strong>Curriculum:</strong> {activeCurriculum?.name}</div>
              <div><strong>Unit:</strong> {activeUnit?.title}</div>
              <div><strong>Level:</strong> {editingLesson.educationalLevel} ({editingLesson.targetAgeGroup})</div>
              <div><strong>Difficulty:</strong> {editingLesson.difficulty || 'Beginner'} | <strong>Format:</strong> {editingLesson.format || 'Lecture'}</div>
              <div><strong>Duration:</strong> {editingLesson.estimatedDuration}</div>
              <div><strong>Version:</strong> {editingLesson.version} | <strong>Status:</strong> {editingLesson.status.toUpperCase()}</div>
              <div><strong>Materials:</strong> {editingLesson.materialsRequired.join(', ') || 'None specified'}</div>
              <div><strong>Supporting Resources:</strong> {editingLesson.supportingResources?.join(', ') || 'None specified'}</div>
              {editingLesson.competencies && editingLesson.competencies.length > 0 && (
                <div className="col-span-2"><strong>Competencies:</strong> {editingLesson.competencies.join(', ')}</div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            {/* Structured Learning Outcomes */}
            <div>
              <h2 className="text-lg font-bold border-b border-black pb-1 uppercase tracking-wider mb-3">Pedagogical Learning Outcomes</h2>
              
              {editingLesson.learningObjectives?.knowledge && editingLesson.learningObjectives.knowledge.length > 0 && (
                <div className="mb-2">
                  <strong>Knowledge (Understand):</strong>
                  <ul className="list-disc pl-5">
                    {editingLesson.learningObjectives.knowledge.map((o, idx) => <li key={idx}>{o}</li>)}
                  </ul>
                </div>
              )}

              {editingLesson.learningObjectives?.skills && editingLesson.learningObjectives.skills.length > 0 && (
                <div className="mb-2">
                  <strong>Skills (Do):</strong>
                  <ul className="list-disc pl-5">
                    {editingLesson.learningObjectives.skills.map((o, idx) => <li key={idx}>{o}</li>)}
                  </ul>
                </div>
              )}

              {editingLesson.learningObjectives?.judgment && editingLesson.learningObjectives.judgment.length > 0 && (
                <div className="mb-2">
                  <strong>Judgment (Evaluate Claims & Evidence):</strong>
                  <ul className="list-disc pl-5">
                    {editingLesson.learningObjectives.judgment.map((o, idx) => <li key={idx}>{o}</li>)}
                  </ul>
                </div>
              )}

              {editingLesson.learningObjectives?.application && editingLesson.learningObjectives.application.length > 0 && (
                <div className="mb-2">
                  <strong>Real-world Application:</strong>
                  <ul className="list-disc pl-5">
                    {editingLesson.learningObjectives.application.map((o, idx) => <li key={idx}>{o}</li>)}
                  </ul>
                </div>
              )}

              {editingLesson.learningObjectives?.reflection && editingLesson.learningObjectives.reflection.length > 0 && (
                <div className="mb-2">
                  <strong>Critical Reflection Goal:</strong>
                  <ul className="list-disc pl-5">
                    {editingLesson.learningObjectives.reflection.map((o, idx) => <li key={idx}>{o}</li>)}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <h2 className="text-lg font-bold border-b border-black pb-1 uppercase tracking-wider mb-2">Key Concepts</h2>
              <p>{editingLesson.keyConcepts.join(', ')}</p>
            </div>

            {editingLesson.vocabulary && editingLesson.vocabulary.length > 0 && (
              <div>
                <h2 className="text-lg font-bold border-b border-black pb-1 uppercase tracking-wider mb-2">Vocabulary</h2>
                <ul className="list-disc pl-5 space-y-1">
                  {editingLesson.vocabulary.map((v, idx) => (
                    <li key={idx}><strong>{v.word}</strong>: {v.definition}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-lg font-bold border-b border-black pb-1 uppercase tracking-wider mb-2">Instructional Explanation</h2>
              <div className="whitespace-pre-wrap">{editingLesson.instructionalExplanation}</div>
            </div>

            {editingLesson.interactiveActivities && editingLesson.interactiveActivities.length > 0 && (
              <div>
                <h2 className="text-lg font-bold border-b border-black pb-1 uppercase tracking-wider mb-2">Interactive Activities</h2>
                {editingLesson.interactiveActivities.map((act, idx) => (
                  <div key={idx} className="mb-3">
                    <div className="font-bold text-xs uppercase">{act.title} ({act.duration})</div>
                    <p className="text-xs whitespace-pre-wrap">{act.instructions}</p>
                  </div>
                ))}
              </div>
            )}

            {editingLesson.caseStudies && editingLesson.caseStudies.length > 0 && (
              <div>
                <h2 className="text-lg font-bold border-b border-black pb-1 uppercase tracking-wider mb-2">Case Studies</h2>
                {editingLesson.caseStudies.map((cs, idx) => (
                  <div key={idx} className="mb-3">
                    <div className="font-bold text-xs uppercase">{cs.title}</div>
                    <p className="text-xs whitespace-pre-wrap">{cs.description}</p>
                    <p className="text-xs italic mt-1">Discussion: {cs.discussionPrompt}</p>
                  </div>
                ))}
              </div>
            )}

            {editingLesson.discussionQuestions && editingLesson.discussionQuestions.length > 0 && (
              <div>
                <h2 className="text-lg font-bold border-b border-black pb-1 uppercase tracking-wider mb-2">Discussion Questions</h2>
                <ul className="list-decimal pl-5 space-y-1">
                  {editingLesson.discussionQuestions.map((q, idx) => (
                    <li key={idx}>{q}</li>
                  ))}
                </ul>
              </div>
            )}

            {editingLesson.debatePrompts && editingLesson.debatePrompts.length > 0 && (
              <div>
                <h2 className="text-lg font-bold border-b border-black pb-1 uppercase tracking-wider mb-2">Debate Prompts</h2>
                <ul className="list-decimal pl-5 space-y-1">
                  {editingLesson.debatePrompts.map((q, idx) => (
                    <li key={idx}>{q}</li>
                  ))}
                </ul>
              </div>
            )}

            {editingLesson.reflectionQuestions && editingLesson.reflectionQuestions.length > 0 && (
              <div>
                <h2 className="text-lg font-bold border-b border-black pb-1 uppercase tracking-wider mb-2">Reflection Questions</h2>
                <ul className="list-disc pl-5 space-y-1">
                  {editingLesson.reflectionQuestions.map((q, idx) => (
                    <li key={idx}>{q}</li>
                  ))}
                </ul>
              </div>
            )}

            {editingLesson.assessmentQuestions && editingLesson.assessmentQuestions.length > 0 && (
              <div className="print-page-break">
                <h2 className="text-lg font-bold border-b border-black pb-1 uppercase tracking-wider mb-4">Assessments</h2>
                {editingLesson.assessmentQuestions.map((q, idx) => (
                  <div key={idx} className="mb-4">
                    <div className="font-bold">Q{idx+1}: {q.question}</div>
                    {q.answers && (
                      <div className="grid grid-cols-2 gap-2 mt-1 text-xs">
                        {q.answers.map((ans, idx) => (
                          <div key={idx}>{String.fromCharCode(65 + idx)}) {ans}</div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Print Only Instructor Details */}
            <div className="print-page-break border-t-2 border-black pt-4 mt-8 space-y-4">
              <h2 className="text-xl font-bold uppercase tracking-wider text-black">Instructor Guide (Confidential)</h2>
              
              {editingLesson.instructorGuidance && (
                <div>
                  <h3 className="font-bold text-xs uppercase mb-1">Pedagogical Guidelines</h3>
                  <p className="text-xs whitespace-pre-wrap">{editingLesson.instructorGuidance}</p>
                </div>
              )}

              {editingLesson.commonMisconceptions && editingLesson.commonMisconceptions.length > 0 && (
                <div>
                  <h3 className="font-bold text-xs uppercase mb-1">Common Misconceptions</h3>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    {editingLesson.commonMisconceptions.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}

              {editingLesson.accessibilityConsiderations && (
                <div>
                  <h3 className="font-bold text-xs uppercase mb-1">Accessibility Accommodations</h3>
                  <p className="text-xs">{editingLesson.accessibilityConsiderations}</p>
                </div>
              )}

              {editingLesson.extensionActivities && editingLesson.extensionActivities.length > 0 && (
                <div>
                  <h3 className="font-bold text-xs uppercase mb-1">Extension Activities</h3>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    {editingLesson.extensionActivities.map((e, idx) => (
                      <li key={idx}>{e}</li>
                    ))}
                  </ul>
                </div>
              )}

              {editingLesson.portfolioArtifactName && (
                <div className="border-t border-gray-250 pt-2 mt-2">
                  <h3 className="font-bold text-xs uppercase mb-1">Portfolio Artifact: {editingLesson.portfolioArtifactName}</h3>
                  <p className="text-xs whitespace-pre-wrap">{editingLesson.portfolioArtifactDescription}</p>
                </div>
              )}

              {editingLesson.instructorScript && (
                <div className="border-t border-gray-250 pt-2 mt-2">
                  <h3 className="font-bold text-xs uppercase mb-1">Facilitator Script Notes</h3>
                  <p className="text-xs whitespace-pre-wrap italic font-serif bg-gray-50 p-2 border rounded">{editingLesson.instructorScript}</p>
                </div>
              )}

              {editingLesson.facilitationGuidance && (
                <div>
                  <h3 className="font-bold text-xs uppercase mb-1">Facilitation Guidance & Pacing</h3>
                  <p className="text-xs whitespace-pre-wrap">{editingLesson.facilitationGuidance}</p>
                </div>
              )}

              {editingLesson.classroomManagement && (
                <div>
                  <h3 className="font-bold text-xs uppercase mb-1">Classroom Management Strategy</h3>
                  <p className="text-xs whitespace-pre-wrap">{editingLesson.classroomManagement}</p>
                </div>
              )}

              {editingLesson.studentWorksheet && (
                <div className="border-t border-gray-250 pt-2 mt-2">
                  <h3 className="font-bold text-xs uppercase mb-1">Printable Student Worksheet</h3>
                  <p className="text-xs whitespace-pre-wrap bg-gray-50 p-2 border rounded font-mono">{editingLesson.studentWorksheet}</p>
                </div>
              )}

              {editingLesson.expectedStudentResponses && (
                <div>
                  <h3 className="font-bold text-xs uppercase mb-1">Expected Student Responses & Exemplars</h3>
                  <p className="text-xs whitespace-pre-wrap">{editingLesson.expectedStudentResponses}</p>
                </div>
              )}

              {editingLesson.localAdaptation && (
                <div>
                  <h3 className="font-bold text-xs uppercase mb-1">Local Adaptation Guidelines</h3>
                  <p className="text-xs whitespace-pre-wrap">{editingLesson.localAdaptation}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ADAPT LESSON VERSION MODAL */}
      <Dialog open={adaptLessonOpen} onOpenChange={setAdaptLessonOpen}>
        <DialogContent className="bg-popover border border-white/10 text-white max-w-sm print-hide">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Adapt Syllabus Version</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Clone this lesson plan and re-target it for a different audience grade or track.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Target Educational Track</label>
              <Select value={adaptTrack} onValueChange={(val) => setAdaptTrack(val as EducationalTrack)}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover border border-white/10 text-white">
                  {educationalTracks.map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Target Age Range</label>
              <Input 
                value={adaptAgeGroup}
                onChange={(e) => setAdaptAgeGroup(e.target.value)}
                className="bg-white/5 border-white/10 text-white"
                placeholder="e.g. 18-22 years"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">New Version Number</label>
              <Input 
                value={adaptVersion}
                onChange={(e) => setAdaptVersion(e.target.value)}
                className="bg-white/5 border-white/10 text-white"
                placeholder="e.g. 1.0.0-adapted"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setAdaptLessonOpen(false)} className="text-white hover:bg-white/5">Cancel</Button>
            <Button onClick={handleAdaptLesson} className="bg-primary hover:bg-primary/90 text-white">Create Adaption</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* NEW LESSON MODAL */}
      <Dialog open={newLessonOpen} onOpenChange={setNewLessonOpen}>
        <DialogContent className="bg-popover border border-white/10 text-white max-w-sm print-hide">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Create Lesson Plan</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Add an empty lesson plan to this unit.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Lesson Title</label>
              <Input 
                placeholder="e.g. Algorithmic Decision Systems"
                value={newLessonTitle}
                onChange={(e) => setNewLessonTitle(e.target.value)}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Target Educational Track</label>
              <Select value={newLessonLevel} onValueChange={(val) => setNewLessonLevel(val as EducationalTrack)}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover border border-white/10 text-white">
                  {educationalTracks.map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setNewLessonOpen(false)} className="text-white hover:bg-white/5">Cancel</Button>
            <Button onClick={handleCreateLesson} className="bg-primary hover:bg-primary/90 text-white" disabled={!newLessonTitle}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* INTERACTIVE CLASSROOM SIMULATION & SLIDESHOW OVERLAY */}
      {isSlideshowActive && editingLesson && (() => {
        const slides = getSlides(editingLesson);
        const currentSlide = slides[currentSlideIndex];
        const progressPercent = Math.round(((currentSlideIndex + 1) / slides.length) * 100);

        return (
          <div className="fixed inset-0 bg-zinc-950 z-50 flex flex-col font-sans text-white select-none overflow-hidden print-hide">
            {/* Top Navigation / Progress */}
            <div className="border-b border-zinc-900 bg-black/60 backdrop-blur-md px-6 py-4 flex items-center justify-between z-10 shrink-0">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsSlideshowActive(false)}
                  className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors animate-pulse"
                >
                  <X className="w-5 h-5" />
                </button>
                <div>
                  <h4 className="text-sm font-bold text-white max-w-[200px] sm:max-w-md truncate">{editingLesson.title}</h4>
                  <p className="text-[10px] text-zinc-500 font-mono">Slide {currentSlideIndex + 1} of {slides.length} ({progressPercent}%)</p>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="hidden md:block flex-1 max-w-md mx-8 bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(16,185,129,0.3)]" 
                  style={{ width: `${progressPercent}%` }} 
                />
              </div>

              <div className="flex items-center gap-2">
                <Badge className="bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-mono text-[10px] uppercase">
                  Simulation Active
                </Badge>
              </div>
            </div>

            {/* Main Presentation Body */}
            <div className="flex-1 overflow-y-auto px-6 py-12 md:py-20 flex justify-center items-start select-text selection:bg-emerald-500/20 scrollbar-hide">
              <div className="w-full max-w-3xl space-y-8">
                
                {/* Intro Slide */}
                {currentSlide?.type === 'intro' && (
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2 animate-pulse">
                        <Badge className="bg-emerald-500/10 border-emerald-500/30 text-emerald-400 uppercase tracking-widest text-[10px] font-mono rounded">
                          {currentSlide.level}
                        </Badge>
                        <Badge className="bg-blue-500/10 border-blue-500/30 text-blue-400 uppercase tracking-widest text-[10px] font-mono rounded">
                          {currentSlide.difficulty || 'Beginner'}
                        </Badge>
                        <span className="text-xs text-zinc-500 font-mono">Duration: {currentSlide.duration}</span>
                      </div>
                      <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight pt-2">
                        {currentSlide.title}
                      </h1>
                    </div>

                    {currentSlide.questions && currentSlide.questions.length > 0 && (
                      <GlassCard className="p-6 border-emerald-500/10 bg-emerald-950/5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 font-mono">Essential Questions</h3>
                        <ul className="list-disc pl-5 text-sm md:text-base text-zinc-300 space-y-2">
                          {currentSlide.questions.map((q: string, i: number) => (
                            <li key={i} className="leading-relaxed">{q}</li>
                          ))}
                        </ul>
                      </GlassCard>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                      {currentSlide.targets?.knowledge && currentSlide.targets.knowledge.length > 0 && (
                        <div className="space-y-2">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono">Learning Target: Knowledge</h3>
                          <ul className="list-disc pl-5 text-xs text-zinc-300 space-y-1.5 leading-relaxed">
                            {currentSlide.targets.knowledge.map((k: string, i: number) => <li key={i}>{k}</li>)}
                          </ul>
                        </div>
                      )}
                      {currentSlide.targets?.skills && currentSlide.targets.skills.length > 0 && (
                        <div className="space-y-2">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono">Learning Target: Skills</h3>
                          <ul className="list-disc pl-5 text-xs text-zinc-300 space-y-1.5 leading-relaxed">
                            {currentSlide.targets.skills.map((s: string, i: number) => <li key={i}>{s}</li>)}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Vocabulary Slide */}
                {currentSlide?.type === 'vocabulary' && (
                  <div className="space-y-8">
                    <div className="text-center md:text-left space-y-2 border-b border-zinc-900 pb-4">
                      <h2 className="text-2xl font-black uppercase tracking-widest text-emerald-400 font-mono text-xs">Vocabulary Checkpoint</h2>
                      <h1 className="text-3xl font-extrabold text-white">Interactive Term Glossary</h1>
                      <p className="text-zinc-400 text-sm">Click any vocabulary term below to unlock its complete educational definition.</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {currentSlide.items.map((vocab: VocabularyItem, i: number) => {
                        const isFlipped = selectedAnswers[`vocab-${i}`] === 'flipped';
                        return (
                          <button 
                            key={i}
                            onClick={() => {
                              setSelectedAnswers(prev => ({
                                ...prev,
                                [`vocab-${i}`]: isFlipped ? '' : 'flipped'
                              }));
                            }}
                            className={`p-6 border text-left rounded-xl transition-all duration-300 hover:scale-[1.01] flex flex-col justify-center gap-2 ${
                              isFlipped 
                                ? 'bg-emerald-950/20 border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.05)]' 
                                : 'bg-zinc-900/60 border-zinc-800 hover:bg-zinc-900 hover:border-zinc-700'
                            }`}
                          >
                            <div className="flex justify-between items-center w-full">
                              <span className="text-lg font-bold text-white">{vocab.word}</span>
                              <span className="text-[10px] font-mono text-zinc-500 uppercase">
                                {isFlipped ? 'Hide definition' : 'Reveal definition'}
                              </span>
                            </div>
                            {isFlipped && (
                              <p className="text-sm text-zinc-300 leading-relaxed border-t border-zinc-900 pt-2 mt-1">
                                {vocab.definition}
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Content / Lecture Slide */}
                {currentSlide?.type === 'content' && (
                  <div className="space-y-8">
                    <div className="border-b border-zinc-900 pb-4">
                      <h2 className="text-2xl font-black uppercase tracking-widest text-emerald-400 font-mono text-xs">Instructional Content</h2>
                      <h1 className="text-3xl font-extrabold text-white">Core Learning Delivery</h1>
                    </div>

                    <div className="text-base md:text-lg text-zinc-300 leading-relaxed space-y-6 whitespace-pre-wrap selection:bg-emerald-500/30">
                      {currentSlide.content}
                    </div>
                  </div>
                )}

                {/* Activity Slide */}
                {currentSlide?.type === 'activity' && (() => {
                  const url = extractUrl(currentSlide.activity.instructions);
                  return (
                    <div className="space-y-8">
                      <div className="border-b border-zinc-900 pb-4 flex justify-between items-end">
                        <div>
                          <h2 className="text-2xl font-black uppercase tracking-widest text-emerald-400 font-mono text-xs">Classroom Simulation {currentSlide.index}</h2>
                          <h1 className="text-3xl font-extrabold text-white">{currentSlide.activity.title}</h1>
                        </div>
                        <span className="font-mono text-sm bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                          {currentSlide.activity.duration}
                        </span>
                      </div>

                      <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl space-y-6">
                        <div className="space-y-2">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono">Interactive Instructions</h3>
                          <p className="text-sm md:text-base text-zinc-300 leading-relaxed whitespace-pre-wrap">
                            {currentSlide.activity.instructions}
                          </p>
                        </div>

                        {url && (
                          <div className="pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row gap-4 items-center justify-between">
                            <span className="text-xs text-zinc-500">Requires visiting the external simulator database.</span>
                            <a 
                              href={url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-black font-bold px-6 py-2.5 rounded-lg text-center flex items-center justify-center gap-2 transition-transform hover:scale-[1.02]"
                            >
                              Launch Simulator Platform
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}

                {/* Case Study Slide */}
                {currentSlide?.type === 'case_study' && (
                  <div className="space-y-8">
                    <div className="border-b border-zinc-900 pb-4">
                      <h2 className="text-2xl font-black uppercase tracking-widest text-emerald-400 font-mono text-xs">Real-World Case Study {currentSlide.index}</h2>
                      <h1 className="text-3xl font-extrabold text-white">{currentSlide.case.title}</h1>
                    </div>

                    <div className="space-y-6">
                      <p className="text-base md:text-lg text-zinc-300 leading-relaxed whitespace-pre-wrap">
                        {currentSlide.case.description}
                      </p>

                      {currentSlide.case.discussionPrompt && (
                        <div className="p-6 bg-blue-950/20 border border-blue-500/20 text-sm md:text-base text-blue-400 italic rounded-xl space-y-2">
                          <strong className="text-xs font-bold uppercase font-mono tracking-wider text-blue-400 not-italic block">Deliberation Prompt</strong>
                          &ldquo;{currentSlide.case.discussionPrompt}&rdquo;
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Quiz Slide */}
                {currentSlide?.type === 'quiz' && (() => {
                  const hasMultipleChoice = currentSlide.questions.some((q: any) => q.answers && q.answers.length > 0);
                  let score = 0;
                  if (quizSubmitted && hasMultipleChoice) {
                    currentSlide.questions.forEach((q: any, idx: number) => {
                      if (q.answers && q.answers.length > 0 && selectedAnswers[idx] === q.correctAnswer) score++;
                    });
                  }

                  return (
                    <div className="space-y-8 animate-fade-in">
                      <div className="border-b border-zinc-900 pb-4 flex justify-between items-end">
                        <div>
                          <h2 className="text-2xl font-black uppercase tracking-widest text-emerald-400 font-mono text-xs">Lesson Assessment</h2>
                          <h1 className="text-3xl font-extrabold text-white">
                            {hasMultipleChoice ? "Classroom Comprehension" : "Performance Task & Portfolio Assessment"}
                          </h1>
                        </div>
                        {quizSubmitted && hasMultipleChoice && (
                          <span className="font-mono text-sm bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded text-emerald-400">
                            Score: {score}/{currentSlide.questions.filter((q: any) => q.answers && q.answers.length > 0).length}
                          </span>
                        )}
                      </div>

                      <div className="space-y-8">
                        {currentSlide.questions.map((q: AssessmentQuestion, qIdx: number) => (
                          <div key={qIdx} className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl space-y-4">
                            <h3 className="font-bold text-white text-base md:text-lg">{qIdx + 1}. {q.question}</h3>
                            
                            {q.answers && q.answers.length > 0 ? (
                              <div className="grid grid-cols-1 gap-2.5">
                                {q.answers.map((answer: string, aIdx: number) => {
                                  const isSelected = selectedAnswers[qIdx] === answer;
                                  const isCorrect = answer === q.correctAnswer;
                                  
                                  let optionStyle = "bg-zinc-900 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/80 text-zinc-300";
                                  if (isSelected && !quizSubmitted) {
                                    optionStyle = "bg-emerald-500/10 border-emerald-500/50 text-emerald-400";
                                  } else if (quizSubmitted) {
                                    if (isCorrect) {
                                      optionStyle = "bg-emerald-950/20 border-emerald-500 text-emerald-400";
                                    } else if (isSelected) {
                                      optionStyle = "bg-red-950/20 border-red-500 text-red-400";
                                    }
                                  }

                                  return (
                                    <button
                                      key={aIdx}
                                      disabled={quizSubmitted}
                                      onClick={() => {
                                        setSelectedAnswers(prev => ({
                                          ...prev,
                                          [qIdx]: answer
                                        }));
                                      }}
                                      className={`p-4 border text-left rounded-xl text-sm transition-all flex items-center justify-between ${optionStyle}`}
                                    >
                                      <span>{answer}</span>
                                      {isSelected && !quizSubmitted && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
                                      {quizSubmitted && isCorrect && <span className="text-emerald-400 font-bold font-mono text-xs">Correct</span>}
                                      {quizSubmitted && isSelected && !isCorrect && <span className="text-red-400 font-bold font-mono text-xs">Incorrect</span>}
                                    </button>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="p-4 bg-zinc-950/60 border border-zinc-900 rounded-xl text-sm text-zinc-300 space-y-1">
                                <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-bold block">Portfolio Deliverable</span>
                                <p className="text-xs text-zinc-400 font-light leading-relaxed">Students formulate this artifact independently or in teams to submit for program certification.</p>
                              </div>
                            )}

                            {((quizSubmitted && q.answers && q.answers.length > 0) || (!q.answers || q.answers.length === 0)) && q.rubric && (
                              <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-400 leading-relaxed">
                                <strong className="text-zinc-300 uppercase font-mono tracking-wider block mb-1">
                                  {!q.answers || q.answers.length === 0 ? "Evaluation Rubric & Standards" : "Pedagogical Rubric Justification"}
                                </strong>
                                {q.rubric}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {hasMultipleChoice && !quizSubmitted && (
                        <Button
                          onClick={() => setQuizSubmitted(true)}
                          disabled={Object.keys(selectedAnswers).length < currentSlide.questions.filter((q: any) => q.answers && q.answers.length > 0).length}
                          className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.15)] disabled:opacity-50"
                        >
                          Submit Answers
                        </Button>
                      )}
                    </div>
                  );
                })()}

                {/* Portfolio Artifact Slide */}
                {currentSlide?.type === 'portfolio' && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-amber-500/10 border-amber-500/30 text-amber-400 font-mono text-[10px] uppercase">
                          Cumulative Portfolio Artifact
                        </Badge>
                        {currentSlide.format && (
                          <Badge className="bg-blue-500/10 border-blue-500/30 text-blue-400 font-mono text-[10px] uppercase">
                            Format: {currentSlide.format}
                          </Badge>
                        )}
                      </div>
                      <h2 className="text-3xl md:text-4xl font-extrabold text-white">{currentSlide.artifactName}</h2>
                    </div>
                    <GlassCard className="p-6 md:p-8 border-emerald-500/10 bg-emerald-950/5 space-y-6">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono mb-2">Portfolio Deliverable Guidelines</h4>
                        <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">
                          {currentSlide.artifactDescription}
                        </p>
                      </div>
                      
                      <div className="border-t border-zinc-900 pt-4 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono">Civic Action Pathway Progression</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] text-zinc-400 text-center font-mono">
                          <div className="p-2 rounded bg-black/40 border border-zinc-900">1. Observe & Understand</div>
                          <div className="p-2 rounded bg-black/40 border border-zinc-900">2. Gather Evidence</div>
                          <div className="p-2 rounded bg-black/40 border border-zinc-900">3. Analyze Stakeholders</div>
                          <div className="p-2 rounded bg-black/40 border border-zinc-900">4. Formulate Policy</div>
                        </div>
                      </div>
                    </GlassCard>
                  </div>
                )}

                {/* Outro / Congratulations Slide */}
                {currentSlide?.type === 'outro' && (
                  <div className="space-y-8 text-center py-6">
                    <div className="flex justify-center">
                      <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                        <Award className="w-16 h-16 animate-bounce" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h1 className="text-3xl md:text-4xl font-extrabold text-white">Lesson Completed!</h1>
                      <p className="text-zinc-400 text-sm max-w-md mx-auto">You have completed the interactive simulation and assessment for this module.</p>
                    </div>

                    {currentSlide.reflections && currentSlide.reflections.length > 0 && (
                      <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-left max-w-xl mx-auto space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">Take-Home Reflection Questions</h3>
                        <ul className="list-decimal pl-5 text-sm text-zinc-300 space-y-3">
                          {currentSlide.reflections.map((r: string, i: number) => (
                            <li key={i} className="leading-relaxed">{r}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {currentSlide.extensions && currentSlide.extensions.length > 0 && (
                      <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-left max-w-xl mx-auto space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 font-mono">Extension Homework Challenges</h3>
                        <ul className="list-disc pl-5 text-xs text-zinc-300 space-y-2">
                          {currentSlide.extensions.map((e: string, i: number) => (
                            <li key={i} className="leading-relaxed">{e}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-4">
                      <Button 
                        onClick={() => setIsSlideshowActive(false)}
                        className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold px-8 py-3 rounded-xl border border-zinc-700 transition-all hover:scale-105"
                      >
                        Exit Slideshow View
                      </Button>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Bottom Navigation Controls */}
            <div className="border-t border-zinc-900 bg-black/60 backdrop-blur-md px-6 py-4 flex items-center justify-between z-10 shrink-0">
              <Button
                disabled={currentSlideIndex === 0}
                onClick={() => setCurrentSlideIndex(prev => prev - 1)}
                variant="ghost"
                className="text-zinc-400 hover:text-white disabled:opacity-30 flex items-center gap-1 hover:bg-zinc-800/50 rounded-lg px-4"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </Button>

              {/* Dots */}
              <div className="hidden sm:flex items-center gap-1.5">
                {slides.map((_, i) => (
                  <div 
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === currentSlideIndex 
                        ? 'w-6 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]' 
                        : 'w-1.5 bg-zinc-800'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                {editingLesson.instructorScript && (
                  <Button 
                    onClick={() => setShowPresenterNotes(prev => !prev)}
                    variant="outline"
                    size="sm"
                    className={`text-xs border-zinc-850 rounded-lg flex items-center gap-1.5 transition-colors ${
                      showPresenterNotes 
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                        : 'text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" /> {showPresenterNotes ? 'Hide Script' : 'Show Script'}
                  </Button>
                )}

                {currentSlideIndex < slides.length - 1 ? (
                  <Button
                    onClick={() => setCurrentSlideIndex(prev => prev + 1)}
                    className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold flex items-center gap-1 px-5 rounded-lg"
                  >
                    Next <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={() => setIsSlideshowActive(false)}
                    className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold flex items-center gap-1 px-5 rounded-lg"
                  >
                    Finish <Check className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Keyboard, slides helper function declarations */}
      {(() => {
        // We inject the effect once via a dummy render helper (standard safe hook mounting in React)
        return null;
      })()}
    </Layout>
  );
}
