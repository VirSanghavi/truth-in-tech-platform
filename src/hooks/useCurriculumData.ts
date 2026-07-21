import { useState, useEffect } from 'react';
import { Curriculum, Program, Unit, Lesson, Revision, EducationalTrack, ContentStatus, ProgramCompetency, VocabularyItem, InteractiveActivity, CaseStudy, AssessmentQuestion } from '../types/curriculum';
import { DEMO_CURRICULA, DEMO_PROGRAMS } from '../data/demoCurriculum';
import { toast } from '@/components/ui/use-toast';

const STORAGE_KEY_CURRICULA = 'truth_in_tech_curricula';
const STORAGE_KEY_PROGRAMS = 'truth_in_tech_programs';

export function useCurriculumData() {
  const [curricula, setCurricula] = useState<Curriculum[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  // Initialize data
  useEffect(() => {
    try {
      const storedCurricula = localStorage.getItem(STORAGE_KEY_CURRICULA);
      const storedPrograms = localStorage.getItem(STORAGE_KEY_PROGRAMS);

      if (storedCurricula) {
        try {
          const parsed = JSON.parse(storedCurricula);
          // If stored curriculum is empty, or is an old version, or is demo content, reset to the new official version
          const needsReset = Array.isArray(parsed) && 
            (parsed.length === 0 || 
             !parsed[0].version || 
             parsed[0].version !== DEMO_CURRICULA[0].version ||
             parsed[0].version.includes('demo'));
          
          if (needsReset) {
            setCurricula(DEMO_CURRICULA);
            localStorage.setItem(STORAGE_KEY_CURRICULA, JSON.stringify(DEMO_CURRICULA));
          } else {
            setCurricula(parsed);
          }
        } catch {
          setCurricula(DEMO_CURRICULA);
          localStorage.setItem(STORAGE_KEY_CURRICULA, JSON.stringify(DEMO_CURRICULA));
        }
      } else {
        setCurricula(DEMO_CURRICULA);
        localStorage.setItem(STORAGE_KEY_CURRICULA, JSON.stringify(DEMO_CURRICULA));
      }

      if (storedPrograms) {
        try {
          const parsed = JSON.parse(storedPrograms);
          const needsReset = Array.isArray(parsed) && 
            (parsed.length === 0 || 
             parsed[0].name.includes('DEMO') || 
             !parsed.some(p => p.id === DEMO_PROGRAMS[0].id));
          
          if (needsReset) {
            setPrograms(DEMO_PROGRAMS);
            localStorage.setItem(STORAGE_KEY_PROGRAMS, JSON.stringify(DEMO_PROGRAMS));
          } else {
            setPrograms(parsed);
          }
        } catch {
          setPrograms(DEMO_PROGRAMS);
          localStorage.setItem(STORAGE_KEY_PROGRAMS, JSON.stringify(DEMO_PROGRAMS));
        }
      } else {
        setPrograms(DEMO_PROGRAMS);
        localStorage.setItem(STORAGE_KEY_PROGRAMS, JSON.stringify(DEMO_PROGRAMS));
      }
    } catch (error) {
      console.error('Failed to load curriculum data from localStorage', error);
      toast({
        title: 'Error Loading Data',
        description: 'Failed to load stored curriculum. Seeding demo database instead.',
        variant: 'destructive',
      });
      setCurricula(DEMO_CURRICULA);
      setPrograms(DEMO_PROGRAMS);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save helper
  const saveState = (updatedCurricula: Curriculum[], updatedPrograms?: Program[]) => {
    try {
      setCurricula(updatedCurricula);
      localStorage.setItem(STORAGE_KEY_CURRICULA, JSON.stringify(updatedCurricula));

      if (updatedPrograms) {
        setPrograms(updatedPrograms);
        localStorage.setItem(STORAGE_KEY_PROGRAMS, JSON.stringify(updatedPrograms));
      }
    } catch (error) {
      console.error('Failed to save curriculum data to localStorage', error);
      toast({
        title: 'Save Failed',
        description: 'Your browser storage is full or disabled. Changes might not persist.',
        variant: 'destructive',
      });
    }
  };

  // --- PROGRAM CRUD ---
  const addProgram = (name: string, description: string) => {
    const newProgram: Program = {
      id: `p-${Date.now()}`,
      name,
      description
    };
    saveState(curricula, [...programs, newProgram]);
    return newProgram;
  };

  // --- CURRICULUM CRUD ---
  const addCurriculum = (curriculum: Omit<Curriculum, 'id' | 'units'>) => {
    const newCurriculum: Curriculum = {
      ...curriculum,
      id: `c-${Date.now()}`,
      units: []
    };
    const nextCurricula = [...curricula, newCurriculum];
    saveState(nextCurricula);
    toast({
      title: 'Curriculum Created',
      description: `"${newCurriculum.name}" has been successfully created.`,
    });
    return newCurriculum;
  };

  const updateCurriculum = (id: string, updates: Partial<Omit<Curriculum, 'id' | 'units'>>) => {
    const nextCurricula = curricula.map(curr => {
      if (curr.id === id) {
        return { ...curr, ...updates };
      }
      return curr;
    });
    saveState(nextCurricula);
    toast({
      title: 'Curriculum Updated',
      description: 'The curriculum metadata has been saved.',
    });
  };

  const deleteCurriculum = (id: string) => {
    const nextCurricula = curricula.filter(curr => curr.id !== id);
    saveState(nextCurricula);
    toast({
      title: 'Curriculum Deleted',
      description: 'The curriculum was removed from the local database.',
    });
  };

  // --- UNIT CRUD ---
  const addUnit = (curriculumId: string, title: string, description: string) => {
    const nextCurricula = curricula.map(curr => {
      if (curr.id === curriculumId) {
        const order = curr.units.length + 1;
        const newUnit: Unit = {
          id: `u-${Date.now()}`,
          curriculumId,
          title,
          description,
          order,
          lessons: []
        };
        return {
          ...curr,
          units: [...curr.units, newUnit]
        };
      }
      return curr;
    });
    saveState(nextCurricula);
    toast({
      title: 'Unit Created',
      description: `"${title}" has been added to the curriculum.`,
    });
  };

  const updateUnit = (curriculumId: string, unitId: string, updates: Partial<Omit<Unit, 'id' | 'curriculumId' | 'lessons'>>) => {
    const nextCurricula = curricula.map(curr => {
      if (curr.id === curriculumId) {
        return {
          ...curr,
          units: curr.units.map(unit => {
            if (unit.id === unitId) {
              return { ...unit, ...updates };
            }
            return unit;
          })
        };
      }
      return curr;
    });
    saveState(nextCurricula);
    toast({
      title: 'Unit Updated',
      description: 'Unit details saved.',
    });
  };

  const deleteUnit = (curriculumId: string, unitId: string) => {
    const nextCurricula = curricula.map(curr => {
      if (curr.id === curriculumId) {
        const filteredUnits = curr.units.filter(unit => unit.id !== unitId);
        // Recalculate orders
        const reorderedUnits = filteredUnits.map((unit, idx) => ({
          ...unit,
          order: idx + 1
        }));
        return {
          ...curr,
          units: reorderedUnits
        };
      }
      return curr;
    });
    saveState(nextCurricula);
    toast({
      title: 'Unit Deleted',
      description: 'Unit has been removed.',
    });
  };

  const moveUnit = (curriculumId: string, unitId: string, direction: 'up' | 'down') => {
    const nextCurricula = curricula.map(curr => {
      if (curr.id === curriculumId) {
        const units = [...curr.units];
        const index = units.findIndex(u => u.id === unitId);
        if (index === -1) return curr;

        const swapIndex = direction === 'up' ? index - 1 : index + 1;
        if (swapIndex < 0 || swapIndex >= units.length) return curr;

        // Swap elements
        const temp = units[index];
        units[index] = units[swapIndex];
        units[swapIndex] = temp;

        // Reassign orders
        const reorderedUnits = units.map((u, idx) => ({
          ...u,
          order: idx + 1
        }));

        return {
          ...curr,
          units: reorderedUnits
        };
      }
      return curr;
    });
    saveState(nextCurricula);
  };

  // --- LESSON CRUD ---
  const createEmptyLesson = (unitId: string, title: string, level: EducationalTrack, order: number): Lesson => {
    return {
      id: `l-${Date.now()}`,
      unitId,
      title,
      order,
      version: '1.0.0',
      status: 'draft',
      internalNotes: '',
      revisionHistory: [{
        id: `rev-${Date.now()}`,
        timestamp: new Date().toISOString(),
        author: 'System Initializer',
        changeDescription: 'Lesson created under educational refactoring architecture.',
        version: '1.0.0'
      }],
      tags: [],
      competencies: [],
      learningObjectives: {
        knowledge: [],
        skills: [],
        judgment: [],
        application: [],
        reflection: []
      },
      targetAgeGroup: '15-18 years',
      educationalLevel: level,
      difficulty: 'Beginner',
      format: 'Lecture',
      estimatedDuration: '60 minutes',
      requiredPriorKnowledge: '',
      keyConcepts: [],
      essentialQuestions: [],
      vocabulary: [],
      instructionalExplanation: 'Provide detailed instructional explanation here.',
      discussionQuestions: [],
      interactiveActivities: [],
      caseStudies: [],
      realWorldExamples: [],
      debatePrompts: [],
      reflectionQuestions: [],
      assessmentQuestions: [],
      instructorGuidance: '',
      commonMisconceptions: [],
      accessibilityConsiderations: '',
      extensionActivities: [],
      materialsRequired: [],
      supportingResources: [],
      instructionalFormat: '',
      instructorScript: '',
      facilitationGuidance: '',
      timingBreakdown: [],
      classroomManagement: '',
      studentWorksheet: '',
      expectedStudentResponses: '',
      enrichmentActivities: [],
      interdisciplinaryConnections: [],
      localAdaptation: '',
      portfolioArtifactName: '',
      portfolioArtifactDescription: ''
    };
  };

  const addLesson = (curriculumId: string, unitId: string, title: string, level: EducationalTrack) => {
    const nextCurricula = curricula.map(curr => {
      if (curr.id === curriculumId) {
        return {
          ...curr,
          units: curr.units.map(unit => {
            if (unit.id === unitId) {
              const order = unit.lessons.length + 1;
              const newLesson = createEmptyLesson(unitId, title, level, order);
              return {
                ...unit,
                lessons: [...unit.lessons, newLesson]
              };
            }
            return unit;
          })
        };
      }
      return curr;
    });
    saveState(nextCurricula);
    toast({
      title: 'Lesson Created',
      description: `"${title}" has been added to the unit.`,
    });
  };

  const updateLesson = (
    curriculumId: string,
    unitId: string,
    lessonId: string,
    updates: Partial<Lesson>,
    changeDescription?: string
  ) => {
    const nextCurricula = curricula.map(curr => {
      if (curr.id === curriculumId) {
        return {
          ...curr,
          units: curr.units.map(unit => {
            if (unit.id === unitId) {
              return {
                ...unit,
                lessons: unit.lessons.map(lesson => {
                  if (lesson.id === lessonId) {
                    const updatedLesson = { ...lesson, ...updates };

                    // Add revision history if change description is provided
                    if (changeDescription) {
                      const newRevision: Revision = {
                        id: `rev-${Date.now()}`,
                        timestamp: new Date().toISOString(),
                        author: 'Curriculum Developer',
                        changeDescription,
                        version: updatedLesson.version || lesson.version
                      };
                      updatedLesson.revisionHistory = [
                        ...lesson.revisionHistory,
                        newRevision
                      ];
                    }

                    return updatedLesson;
                  }
                  return lesson;
                })
              };
            }
            return unit;
          })
        };
      }
      return curr;
    });
    saveState(nextCurricula);
  };

  const deleteLesson = (curriculumId: string, unitId: string, lessonId: string) => {
    const nextCurricula = curricula.map(curr => {
      if (curr.id === curriculumId) {
        return {
          ...curr,
          units: curr.units.map(unit => {
            if (unit.id === unitId) {
              const filteredLessons = unit.lessons.filter(l => l.id !== lessonId);
              const reorderedLessons = filteredLessons.map((l, idx) => ({
                ...l,
                order: idx + 1
              }));
              return {
                ...unit,
                lessons: reorderedLessons
              };
            }
            return unit;
          })
        };
      }
      return curr;
    });
    saveState(nextCurricula);
    toast({
      title: 'Lesson Deleted',
      description: 'The lesson has been deleted.',
    });
  };

  const moveLesson = (curriculumId: string, unitId: string, lessonId: string, direction: 'up' | 'down') => {
    const nextCurricula = curricula.map(curr => {
      if (curr.id === curriculumId) {
        return {
          ...curr,
          units: curr.units.map(unit => {
            if (unit.id === unitId) {
              const lessons = [...unit.lessons];
              const index = lessons.findIndex(l => l.id === lessonId);
              if (index === -1) return unit;

              const swapIndex = direction === 'up' ? index - 1 : index + 1;
              if (swapIndex < 0 || swapIndex >= lessons.length) return unit;

              // Swap
              const temp = lessons[index];
              lessons[index] = lessons[swapIndex];
              lessons[swapIndex] = temp;

              const reorderedLessons = lessons.map((l, idx) => ({
                ...l,
                order: idx + 1
              }));

              return {
                ...unit,
                lessons: reorderedLessons
              };
            }
            return unit;
          })
        };
      }
      return curr;
    });
    saveState(nextCurricula);
  };

  const duplicateLesson = (curriculumId: string, unitId: string, lessonId: string) => {
    let duplicatedName = '';
    const nextCurricula = curricula.map(curr => {
      if (curr.id === curriculumId) {
        return {
          ...curr,
          units: curr.units.map(unit => {
            if (unit.id === unitId) {
              const sourceLesson = unit.lessons.find(l => l.id === lessonId);
              if (!sourceLesson) return unit;

              duplicatedName = `${sourceLesson.title} (Copy)`;
              const newOrder = unit.lessons.length + 1;
              const clonedLesson: Lesson = {
                ...JSON.parse(JSON.stringify(sourceLesson)), // Deep clone
                id: `l-${Date.now()}`,
                title: duplicatedName,
                order: newOrder,
                status: 'draft',
                revisionHistory: [{
                  id: `rev-${Date.now()}`,
                  timestamp: new Date().toISOString(),
                  author: 'System Cloner',
                  changeDescription: `Duplicated from "${sourceLesson.title}".`,
                  version: sourceLesson.version
                }]
              };

              return {
                ...unit,
                lessons: [...unit.lessons, clonedLesson]
              };
            }
            return unit;
          })
        };
      }
      return curr;
    });
    saveState(nextCurricula);
    toast({
      title: 'Lesson Duplicated',
      description: `"${duplicatedName}" was added.`,
    });
  };

  const duplicateAndAdaptLesson = (
    curriculumId: string,
    unitId: string,
    lessonId: string,
    targetTrack: EducationalTrack,
    targetAgeGroup: string,
    targetVersion: string
  ) => {
    let duplicatedName = '';
    const nextCurricula = curricula.map(curr => {
      if (curr.id === curriculumId) {
        return {
          ...curr,
          units: curr.units.map(unit => {
            if (unit.id === unitId) {
              const sourceLesson = unit.lessons.find(l => l.id === lessonId);
              if (!sourceLesson) return unit;

              duplicatedName = `${sourceLesson.title} (${targetTrack})`;
              const newOrder = unit.lessons.length + 1;
              
              const clonedLesson: Lesson = {
                ...JSON.parse(JSON.stringify(sourceLesson)), // Deep clone
                id: `l-${Date.now()}`,
                title: duplicatedName,
                order: newOrder,
                status: 'draft',
                educationalLevel: targetTrack,
                targetAgeGroup,
                version: targetVersion,
                revisionHistory: [{
                  id: `rev-${Date.now()}`,
                  timestamp: new Date().toISOString(),
                  author: 'System Adaptive Cloner',
                  changeDescription: `Duplicated from "${sourceLesson.title}" and adapted for ${targetTrack}.`,
                  version: targetVersion
                }]
              };

              return {
                ...unit,
                lessons: [...unit.lessons, clonedLesson]
              };
            }
            return unit;
          })
        };
      }
      return curr;
    });
    saveState(nextCurricula);
    toast({
      title: 'Lesson Adapted',
      description: `New version created for ${targetTrack}.`,
    });
  };

  // --- IMPORT / EXPORT FUNCTIONS ---
  const exportToJson = () => {
    try {
      const dataStr = JSON.stringify({ curricula, programs }, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      
      const exportFileDefaultName = `truthintech_curriculum_${new Date().toISOString().split('T')[0]}.json`;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();

      toast({
        title: 'Export Successful',
        description: 'All curriculum and program data downloaded as JSON.',
      });
    } catch (e) {
      console.error(e);
      toast({
        title: 'Export Failed',
        description: 'Could not serialize the database.',
        variant: 'destructive',
      });
    }
  };

  const importFromJsonString = (jsonContent: string) => {
    try {
      const parsed = JSON.parse(jsonContent);
      
      if (!parsed.curricula || !Array.isArray(parsed.curricula)) {
        throw new Error("Missing 'curricula' array in JSON structure.");
      }

      // Re-seed default program if missing
      const nextPrograms = parsed.programs && Array.isArray(parsed.programs) 
        ? parsed.programs 
        : programs;

      saveState(parsed.curricula, nextPrograms);
      toast({
        title: 'Import Successful',
        description: `Imported ${parsed.curricula.length} curricula successfully.`,
      });
      return true;
    } catch (error) {
      console.error(error);
      toast({
        title: 'Import Failed',
        description: error instanceof Error ? error.message : 'Invalid JSON file structure.',
        variant: 'destructive',
      });
      return false;
    }
  };

  const exportLessonToMarkdown = (lesson: Lesson, unitTitle: string, curriculumName: string): string => {
    let md = `# Lesson Plan: ${lesson.title}\n\n`;
    md += `**Curriculum:** ${curriculumName}  \n`;
    md += `**Unit:** ${unitTitle}  \n`;
    md += `**Target Age Group:** ${lesson.targetAgeGroup}  \n`;
    md += `**Educational Level:** ${lesson.educationalLevel}  \n`;
    md += `**Difficulty:** ${lesson.difficulty || 'Beginner'}  \n`;
    md += `**Format:** ${lesson.format || 'Lecture'}  \n`;
    md += `**Estimated Duration:** ${lesson.estimatedDuration}  \n`;
    md += `**Required Prior Knowledge:** ${lesson.requiredPriorKnowledge || 'None'}  \n`;
    md += `**Version:** ${lesson.version} | **Status:** ${lesson.status.toUpperCase()}  \n\n`;

    md += `## Mapped Program Competencies\n`;
    if (lesson.competencies && lesson.competencies.length > 0) {
      lesson.competencies.forEach(comp => {
        md += `- **${comp}**\n`;
      });
    } else {
      md += `*No competencies mapped.*\n`;
    }
    md += `\n`;

    md += `## Rigorous Learning Objectives (Learning Targets)\n\n`;
    
    md += `### 1. Knowledge (What the learner should understand)\n`;
    (lesson.learningObjectives?.knowledge || []).forEach(o => {
      md += `- ${o}\n`;
    });
    md += `\n`;

    md += `### 2. Skills (What the learner should be able to do)\n`;
    (lesson.learningObjectives?.skills || []).forEach(o => {
      md += `- ${o}\n`;
    });
    md += `\n`;

    md += `### 3. Judgment (How the learner should evaluate competing claims/evidence)\n`;
    (lesson.learningObjectives?.judgment || []).forEach(o => {
      md += `- ${o}\n`;
    });
    md += `\n`;

    md += `### 4. Application (How the learner should apply the concepts to real-world situations)\n`;
    (lesson.learningObjectives?.application || []).forEach(o => {
      md += `- ${o}\n`;
    });
    md += `\n`;

    md += `### 5. Reflection (How the learner should consider the implications of the topic)\n`;
    (lesson.learningObjectives?.reflection || []).forEach(o => {
      md += `- ${o}\n`;
    });
    md += `\n`;

    md += `## Key Concepts\n`;
    lesson.keyConcepts.forEach(concept => {
      md += `- ${concept}\n`;
    });
    md += `\n`;

    md += `## Essential Questions\n`;
    lesson.essentialQuestions.forEach(q => {
      md += `- ${q}\n`;
    });
    md += `\n`;

    md += `## Vocabulary\n`;
    lesson.vocabulary.forEach(v => {
      md += `- **${v.word}**: ${v.definition}\n`;
    });
    md += `\n`;

    md += `## Materials Required\n`;
    lesson.materialsRequired.forEach(mat => {
      md += `- ${mat}\n`;
    });
    md += `\n`;

    md += `## Instructional Explanation\n\n${lesson.instructionalExplanation}\n\n`;

    md += `## Interactive Activities\n\n`;
    lesson.interactiveActivities.forEach(act => {
      md += `### Activity: ${act.title} (${act.duration})\n`;
      md += `${act.instructions}\n\n`;
    });

    md += `## Case Studies\n\n`;
    lesson.caseStudies.forEach(cs => {
      md += `### Case Study: ${cs.title}\n`;
      md += `${cs.description}\n\n`;
      md += `*Discussion Prompt:* ${cs.discussionPrompt}\n\n`;
    });

    md += `## Real-World Examples\n`;
    lesson.realWorldExamples.forEach(ex => {
      md += `- ${ex}\n`;
    });
    md += `\n`;

    md += `## Discussion & Debate Prompts\n`;
    md += `### Discussion Questions\n`;
    lesson.discussionQuestions.forEach(dq => {
      md += `- ${dq}\n`;
    });
    md += `\n### Debate / Deliberation Prompts\n`;
    lesson.debatePrompts.forEach(dp => {
      md += `- ${dp}\n`;
    });
    md += `\n`;

    md += `## Reflection Questions\n`;
    lesson.reflectionQuestions.forEach(rq => {
      md += `- ${rq}\n`;
    });
    md += `\n`;

    md += `## Assessment Questions (Determining if learning occurred)\n\n`;
    lesson.assessmentQuestions.forEach((aq, idx) => {
      md += `**Question ${idx + 1}:** ${aq.question}  \n`;
      if (aq.answers && aq.answers.length > 0) {
        aq.answers.forEach((ans, aIdx) => {
          const letter = String.fromCharCode(65 + aIdx);
          md += `${letter}) ${ans}  \n`;
        });
        md += `*Correct Answer:* ${aq.correctAnswer}  \n`;
      }
      if (aq.rubric) {
        md += `*Grading Rubric:* ${aq.rubric}  \n`;
      }
      md += `\n`;
    });

    md += `## Instructor Guidance & Common Misconceptions\n\n`;
    md += `### Guidance\n${lesson.instructorGuidance || 'No separate instructor guidance specified.'}\n\n`;
    md += `### Misconceptions\n`;
    lesson.commonMisconceptions.forEach(m => {
      md += `- ${m}\n`;
    });
    md += `\n`;

    md += `## Accessibility & Extension\n\n`;
    md += `### Accessibility Considerations\n${lesson.accessibilityConsiderations || 'None specified.'}\n\n`;
    md += `### Extension Activities\n`;
    lesson.extensionActivities.forEach(ext => {
      md += `- ${ext}\n`;
    });
    md += `\n`;

    md += `## Supporting Resources\n`;
    if (lesson.supportingResources && lesson.supportingResources.length > 0) {
      lesson.supportingResources.forEach(res => {
        md += `- ${res}\n`;
      });
    } else {
      md += `*No supporting resources specified.*\n`;
    }
    md += `\n`;

    md += `## Flagship Program Extensions\n\n`;
    md += `### Instructional Format\n${lesson.instructionalFormat || 'Not specified.'}\n\n`;
    md += `### Instructor Script\n${lesson.instructorScript || 'Not specified.'}\n\n`;
    md += `### Facilitation Guidance\n${lesson.facilitationGuidance || 'Not specified.'}\n\n`;
    md += `### Classroom Management\n${lesson.classroomManagement || 'Not specified.'}\n\n`;
    md += `### Student Worksheet\n${lesson.studentWorksheet || 'Not specified.'}\n\n`;
    md += `### Expected Student Responses\n${lesson.expectedStudentResponses || 'Not specified.'}\n\n`;
    md += `### Local Adaptation Guidance\n${lesson.localAdaptation || 'Not specified.'}\n\n`;
    md += `### Portfolio Artifact: ${lesson.portfolioArtifactName || 'Not specified.'}\n${lesson.portfolioArtifactDescription || 'Not specified.'}\n\n`;

    md += `### Enrichment Activities\n`;
    if (lesson.enrichmentActivities && lesson.enrichmentActivities.length > 0) {
      lesson.enrichmentActivities.forEach(act => {
        md += `- ${act}\n`;
      });
    } else {
      md += `*None specified.*\n`;
    }
    md += `\n`;

    md += `### Interdisciplinary Connections\n`;
    if (lesson.interdisciplinaryConnections && lesson.interdisciplinaryConnections.length > 0) {
      lesson.interdisciplinaryConnections.forEach(conn => {
        md += `- ${conn}\n`;
      });
    } else {
      md += `*None specified.*\n`;
    }

    return md;
  };

  const triggerMarkdownDownload = (lesson: Lesson, unitTitle: string, curriculumName: string) => {
    const mdContent = exportLessonToMarkdown(lesson, unitTitle, curriculumName);
    const dataUri = 'data:text/markdown;charset=utf-8,' + encodeURIComponent(mdContent);
    const filename = `${lesson.title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_lesson_plan.md`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', filename);
    linkElement.click();

    toast({
      title: 'Markdown Downloaded',
      description: `"${lesson.title}" has been saved as markdown.`,
    });
  };

  return {
    curricula,
    programs,
    loading,
    addProgram,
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
    exportLessonToMarkdown,
    triggerMarkdownDownload
  };
}
