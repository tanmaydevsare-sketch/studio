
'use client';

import type { Assessment, AssessmentQuestion } from "@/lib/types";
import { useState } from 'react';
import { produce } from 'immer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { PlusCircle, Trash2, GripVertical, FileCheck, ChevronDown } from "lucide-react";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";

interface AssessmentEditorProps {
    assessments: Assessment[];
    onAssessmentsChange: (assessments: Assessment[]) => void;
}


const QuestionEditor = ({ question, onQuestionChange, onDeleteQuestion }: {
    question: AssessmentQuestion;
    onQuestionChange: (updatedQuestion: AssessmentQuestion) => void;
    onDeleteQuestion: () => void;
}) => {

    const handleOptionChange = (optionId: string, text: string) => {
        onQuestionChange(produce(question, draft => {
            const option = draft.options.find(o => o.id === optionId);
            if (option) option.text = text;
        }));
    };

    const handleCorrectToggle = (optionId: string) => {
        onQuestionChange(produce(question, draft => {
            const option = draft.options.find(o => o.id === optionId);
            if (option) option.isCorrect = !option.isCorrect;
        }));
    };

    const addOption = () => {
        onQuestionChange(produce(question, draft => {
            draft.options.push({
                id: `opt-${Date.now()}`,
                text: 'New Option',
                isCorrect: false
            });
        }));
    };
    
    const deleteOption = (optionId: string) => {
         onQuestionChange(produce(question, draft => {
            draft.options = draft.options.filter(o => o.id !== optionId);
        }));
    };

    return (
        <Card className="bg-muted/30 border-l-4 border-primary">
            <CardHeader className="flex flex-row items-start gap-4">
                <GripVertical className="h-5 w-5 text-muted-foreground mt-2 cursor-grab" />
                <div className="flex-1 space-y-2">
                    <Label htmlFor={`q-text-${question.id}`}>Question Text</Label>
                    <Textarea 
                        id={`q-text-${question.id}`}
                        value={question.question}
                        onChange={e => onQuestionChange({...question, question: e.target.value})}
                        placeholder="e.g., What is the capital of France?"
                    />
                    <div className="w-24">
                        <Label htmlFor={`q-points-${question.id}`}>Points</Label>
                        <Input 
                            id={`q-points-${question.id}`}
                            type="number"
                            value={question.points}
                            onChange={e => onQuestionChange({...question, points: parseInt(e.target.value) || 0})}
                        />
                    </div>
                </div>
                <Button variant="ghost" size="icon" onClick={onDeleteQuestion}>
                    <Trash2 className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent className="pl-16 space-y-4">
                <div>
                    <Label>Options</Label>
                    <div className="space-y-2">
                        {question.options.map(option => (
                            <div key={option.id} className="flex items-center gap-3">
                                <Checkbox 
                                    id={`opt-check-${option.id}`}
                                    checked={option.isCorrect}
                                    onCheckedChange={() => handleCorrectToggle(option.id)}
                                />
                                <Input 
                                    value={option.text}
                                    onChange={(e) => handleOptionChange(option.id, e.target.value)}
                                />
                                <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => deleteOption(option.id)} disabled={question.options.length <= 1}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
                 <Button variant="outline" size="sm" onClick={addOption}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Option
                </Button>
            </CardContent>
        </Card>
    )
}

export function AssessmentEditor({ assessments, onAssessmentsChange }: AssessmentEditorProps) {

    const handleAddAssessment = () => {
        const newAssessment: Assessment = {
            id: `asmt-${Date.now()}`,
            title: 'New Assessment',
            questions: [],
        };
        onAssessmentsChange([...assessments, newAssessment]);
    };

    const handleDeleteAssessment = (id: string) => {
        onAssessmentsChange(assessments.filter(a => a.id !== id));
    };

    const handleAssessmentChange = (updatedAssessment: Assessment) => {
        onAssessmentsChange(assessments.map(a => a.id === updatedAssessment.id ? updatedAssessment : a));
    }
    
    const handleAddQuestion = (assessmentId: string) => {
        const newQuestion: AssessmentQuestion = {
            id: `q-${Date.now()}`,
            question: 'Untitled Question',
            type: 'multiple-choice',
            points: 10,
            options: [{id: `opt-${Date.now()}`, text: 'Correct Answer', isCorrect: true}, {id: `opt-${Date.now()+1}`, text: 'Wrong Answer', isCorrect: false}]
        };

        const newAssessments = produce(assessments, draft => {
            const assessment = draft.find(a => a.id === assessmentId);
            if (assessment) {
                assessment.questions.push(newQuestion);
            }
        });
        onAssessmentsChange(newAssessments);
    };

    const handleQuestionChange = (assessmentId: string, updatedQuestion: AssessmentQuestion) => {
        const newAssessments = produce(assessments, draft => {
            const assessment = draft.find(a => a.id === assessmentId);
            if(assessment) {
                const questionIndex = assessment.questions.findIndex(q => q.id === updatedQuestion.id);
                if(questionIndex !== -1) {
                    assessment.questions[questionIndex] = updatedQuestion;
                }
            }
        });
        onAssessmentsChange(newAssessments);
    };

    const handleDeleteQuestion = (assessmentId: string, questionId: string) => {
        const newAssessments = produce(assessments, draft => {
            const assessment = draft.find(a => a.id === assessmentId);
            if(assessment) {
                assessment.questions = assessment.questions.filter(q => q.id !== questionId);
            }
        });
        onAssessmentsChange(newAssessments);
    }

    return (
        <div className="space-y-6 p-2">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileCheck className="h-6 w-6" />
                        Assessment Manager
                    </CardTitle>
                    <CardDescription>
                        Create and manage graded assessments like quizzes and exams for your course.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={handleAddAssessment} className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add New Assessment
                    </Button>
                </CardContent>
            </Card>

            <Accordion type="multiple" className="w-full space-y-4">
                {assessments.map(assessment => (
                    <AccordionItem value={assessment.id} key={assessment.id} className="border-none">
                        <Card>
                             <div className="flex items-center p-4">
                                <AccordionTrigger className="flex-1 hover:no-underline p-0">
                                    <div className="flex-1 text-left">
                                        <Input
                                            value={assessment.title}
                                            onClick={(e) => e.stopPropagation()}
                                            onChange={(e) => handleAssessmentChange({ ...assessment, title: e.target.value })}
                                            className="text-lg font-semibold border-0 shadow-none focus-visible:ring-0 p-0 h-auto"
                                        />
                                    </div>
                                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
                                </AccordionTrigger>
                                <Button variant="ghost" size="icon" className="ml-2" onClick={() => handleDeleteAssessment(assessment.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                            <AccordionContent className="p-4 pt-0">
                                <div className="space-y-4">
                                   {assessment.questions.map(q => (
                                        <QuestionEditor 
                                            key={q.id}
                                            question={q}
                                            onQuestionChange={(updated) => handleQuestionChange(assessment.id, updated)}
                                            onDeleteQuestion={() => handleDeleteQuestion(assessment.id, q.id)}
                                        />
                                   ))}
                                    <Button variant="outline" className="w-full" onClick={() => handleAddQuestion(assessment.id)}>
                                        <PlusCircle className="mr-2 h-4 w-4" /> Add Question to "{assessment.title}"
                                    </Button>
                                </div>
                            </AccordionContent>
                        </Card>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    )
}
