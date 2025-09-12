

'use client';

import type { Assessment, AssessmentQuestion, AssessmentQuestionOption } from "@/lib/types";
import { useState } from 'react';
import { produce } from 'immer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { PlusCircle, Trash2, GripVertical, FileCheck, CheckSquare, Type, Tally2 } from "lucide-react";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

interface AssessmentEditorProps {
    assessments: Assessment[];
    onAssessmentsChange: (assessments: Assessment[]) => void;
}

const questionTypes = [
    { value: 'multiple-choice', label: 'Multiple Choice', icon: CheckSquare },
    { value: 'true-false', label: 'True/False', icon: Tally2 },
    { value: 'short-answer', label: 'Short Answer', icon: Type },
    { value: 'essay', label: 'Essay', icon: Type },
] as const;

const QuestionEditor = ({ question, onQuestionChange, onDeleteQuestion }: {
    question: AssessmentQuestion;
    onQuestionChange: (updatedQuestion: AssessmentQuestion) => void;
    onDeleteQuestion: () => void;
}) => {

    const handleOptionChange = (optionId: string, text: string) => {
        onQuestionChange(produce(question, draft => {
            if (draft.type === 'multiple-choice') {
                const option = draft.options?.find(o => o.id === optionId);
                if (option) option.text = text;
            }
        }));
    };
    
    const setCorrectOption = (optionId: string) => {
        onQuestionChange(produce(question, draft => {
            if (draft.type === 'multiple-choice') {
                draft.correctOptionId = optionId;
            }
        }));
    }

    const addOption = () => {
        onQuestionChange(produce(question, draft => {
            if (draft.type === 'multiple-choice') {
                if (!draft.options) draft.options = [];
                draft.options.push({
                    id: `opt-${Date.now()}`,
                    text: 'New Option',
                });
            }
        }));
    };
    
    const deleteOption = (optionId: string) => {
         onQuestionChange(produce(question, draft => {
            if (draft.type === 'multiple-choice' && draft.options) {
                draft.options = draft.options.filter(o => o.id !== optionId);
                 if (draft.correctOptionId === optionId) {
                    draft.correctOptionId = draft.options[0]?.id || undefined;
                }
            }
        }));
    };

    const handleTypeChange = (newType: AssessmentQuestion['type']) => {
        onQuestionChange(produce(question, draft => {
            draft.type = newType;
            // Set defaults for the new type
            if (newType === 'multiple-choice' && !draft.options) {
                const defaultOptionId = `opt-${Date.now()}`;
                draft.options = [{ id: defaultOptionId, text: 'Correct Answer' }];
                draft.correctOptionId = defaultOptionId;
                delete draft.answer;
            } else if (newType === 'true-false' && typeof draft.answer !== 'boolean') {
                draft.answer = true;
                delete draft.options;
                delete draft.correctOptionId;
            } else if (newType === 'short-answer' || newType === 'essay') {
                delete draft.options;
                delete draft.correctOptionId;
                delete draft.answer;
            }
        }));
    };

    const renderAnswerEditor = () => {
        switch (question.type) {
            case 'multiple-choice':
                return (
                    <div className="space-y-4">
                        <Label>Options (select the correct answer)</Label>
                        <RadioGroup value={question.correctOptionId} onValueChange={setCorrectOption}>
                            {question.options?.map(option => (
                                <div key={option.id} className="flex items-center gap-3">
                                    <RadioGroupItem value={option.id} id={`opt-radio-${option.id}`} />
                                    <Input
                                        value={option.text}
                                        onChange={(e) => handleOptionChange(option.id, e.target.value)}
                                    />
                                    <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => deleteOption(option.id)} disabled={(question.options?.length || 0) <= 1}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </RadioGroup>
                        <Button variant="outline" size="sm" onClick={addOption}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Option
                        </Button>
                    </div>
                );
            case 'true-false':
                return (
                    <div>
                        <Label>Correct Answer</Label>
                        <RadioGroup
                            value={String(question.answer)}
                            onValueChange={(val) => onQuestionChange(produce(question, draft => { draft.answer = val === 'true' }))}
                            className="flex gap-4 mt-2"
                        >
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="true" id={`true-${question.id}`} />
                                <Label htmlFor={`true-${question.id}`}>True</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="false" id={`false-${question.id}`} />
                                <Label htmlFor={`false-${question.id}`}>False</Label>
                            </div>
                        </RadioGroup>
                    </div>
                );
            case 'short-answer':
            case 'essay':
                return (
                    <p className="text-sm text-muted-foreground italic">Manual grading required. No correct answer needs to be set here.</p>
                )
            default:
                return null;
        }
    }

    return (
        <Card className="bg-muted/30 border-l-4 border-primary">
            <CardHeader className="flex flex-row items-start gap-4">
                <GripVertical className="h-5 w-5 text-muted-foreground mt-2 cursor-grab" />
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor={`q-text-${question.id}`}>Question Text</Label>
                        <Textarea
                            id={`q-text-${question.id}`}
                            value={question.question}
                            onChange={e => onQuestionChange({ ...question, question: e.target.value })}
                            placeholder="e.g., What is the capital of France?"
                        />
                    </div>
                    <div className="flex gap-4">
                        <div className="space-y-2 w-24">
                            <Label htmlFor={`q-points-${question.id}`}>Points</Label>
                            <Input
                                id={`q-points-${question.id}`}
                                type="number"
                                value={question.points}
                                onChange={e => onQuestionChange({ ...question, points: parseInt(e.target.value) || 0 })}
                            />
                        </div>
                         <div className="space-y-2 flex-1">
                            <Label htmlFor={`q-type-${question.id}`}>Question Type</Label>
                             <Select value={question.type} onValueChange={(v) => handleTypeChange(v as AssessmentQuestion['type'])}>
                                <SelectTrigger id={`q-type-${question.id}`}>
                                    <SelectValue placeholder="Select type..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {questionTypes.map(qt => <SelectItem key={qt.value} value={qt.value}>{qt.label}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
                <Button variant="ghost" size="icon" onClick={onDeleteQuestion}>
                    <Trash2 className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent className="pl-16 space-y-4">
                {renderAnswerEditor()}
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
    
    const handleAddQuestion = (assessmentId: string, type: AssessmentQuestion['type']) => {
        const newQuestion: AssessmentQuestion = {
            id: `q-${Date.now()}`,
            question: 'Untitled Question',
            type: type,
            points: 10,
        };

        if (type === 'multiple-choice') {
            const defaultOptionId = `opt-${Date.now()}`;
            newQuestion.options = [{id: defaultOptionId, text: 'Correct Answer'}, {id: `opt-${Date.now()+1}`, text: 'Wrong Answer'}];
            newQuestion.correctOptionId = defaultOptionId;
        }
        if (type === 'true-false') {
            newQuestion.answer = true;
        }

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
                                </AccordionTrigger>
                                <Button variant="ghost" size="icon" className="ml-2 h-9 w-9 shrink-0" onClick={() => handleDeleteAssessment(assessment.id)}>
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
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="outline" className="w-full">
                                                <PlusCircle className="mr-2 h-4 w-4" /> Add Question to "{assessment.title}"
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent className="w-56">
                                            {questionTypes.map(qt => {
                                                const Icon = qt.icon;
                                                return (
                                                    <DropdownMenuItem key={qt.value} onClick={() => handleAddQuestion(assessment.id, qt.value)}>
                                                        <Icon className="mr-2 h-4 w-4" />
                                                        <span>{qt.label}</span>
                                                    </DropdownMenuItem>
                                                )
                                            })}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </AccordionContent>
                        </Card>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    )
}
