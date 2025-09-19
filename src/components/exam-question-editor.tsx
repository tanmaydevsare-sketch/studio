

'use client';

import type { Assessment, AssessmentQuestion, AssessmentQuestionOption } from "@/lib/types";
import { useState } from 'react';
import { produce } from 'immer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { PlusCircle, Trash2, GripVertical, FileCheck, CheckSquare, Type, Tally2, Edit, ArrowLeft, Combine, ListCollapse, Sticker } from "lucide-react";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { ScrollArea } from "./ui/scroll-area";
import { RichTextEditor } from "./rich-text-editor";

interface ExamQuestionEditorProps {
    exams: Assessment[];
    onExamsChange: (exams: Assessment[]) => void;
}

type ViewMode = 'list' | 'editor';

const questionTypes = [
    { value: 'multiple-choice', label: 'Multiple Choice', icon: CheckSquare },
    { value: 'true-false', label: 'True/False', icon: Tally2 },
    { value: 'short-answer', label: 'Short Answer', icon: Type },
    { value: 'essay', label: 'Essay', icon: Type },
    { value: 'matching', label: 'Matching', icon: Combine },
    { value: 'ordering', label: 'Ordering', icon: ListCollapse },
    { value: 'fill-in-the-blanks', label: 'Fill in the Blanks', icon: Sticker },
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
            } else if (newType === 'short-answer' || newType === 'essay' || newType === 'matching' || newType === 'ordering' || newType === 'fill-in-the-blanks') {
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
                );
            case 'matching':
                 return (
                    <p className="text-sm text-muted-foreground italic">Use this for matching questions. The editor for this question type is a placeholder and not yet implemented.</p>
                );
            case 'ordering':
                 return (
                    <p className="text-sm text-muted-foreground italic">Use this for ordering questions. The editor for this question type is a placeholder and not yet implemented.</p>
                );
            case 'fill-in-the-blanks':
                 return (
                    <p className="text-sm text-muted-foreground italic">Use this for fill-in-the-blanks questions. The editor for this question type is a placeholder and not yet implemented.</p>
                );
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
                        <RichTextEditor
                            id={`q-text-${question.id}`}
                            value={question.question}
                            onChange={value => onQuestionChange({ ...question, question: value })}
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

export function ExamQuestionEditor({ exams, onExamsChange }: ExamQuestionEditorProps) {
    const [viewMode, setViewMode] = useState<ViewMode>('list');
    const [currentExam, setCurrentExam] = useState<Assessment | null>(null);

    const handleAddNew = () => {
        setCurrentExam({
            id: `exam-${Date.now()}`,
            title: 'New Exam',
            questions: [],
        });
        setViewMode('editor');
    };

    const handleEdit = (exam: Assessment) => {
        setCurrentExam(exam);
        setViewMode('editor');
    };

    const handleBackToList = () => {
        setCurrentExam(null);
        setViewMode('list');
    };

    const handleSaveAndExit = (examToSave: Assessment) => {
        const exists = exams.some(a => a.id === examToSave.id);
        if (exists) {
            onExamsChange(exams.map(a => a.id === examToSave.id ? examToSave : a));
        } else {
            onExamsChange([...exams, examToSave]);
        }
        handleBackToList();
    };

    const handleDeleteExam = (id: string) => {
        onExamsChange(exams.filter(a => a.id !== id));
    };

    if (viewMode === 'editor' && currentExam) {
        return (
            <ExamSingleEditor 
                exam={currentExam}
                onSave={handleSaveAndExit}
                onBack={handleBackToList}
            />
        )
    }

    return (
        <Card className="border-0 shadow-none">
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle className="flex items-center gap-2">
                        <FileCheck className="h-6 w-6" />
                        Exam Manager
                    </CardTitle>
                    <CardDescription>
                        Create and manage graded exams for your course.
                    </CardDescription>
                </div>
                <Button onClick={handleAddNew}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add New Exam
                </Button>
            </CardHeader>
            <CardContent className="space-y-4">
                {exams.map(exam => (
                    <Card key={exam.id}>
                        <div className="flex items-center p-4">
                            <div className="flex-1">
                                <p className="font-semibold">{exam.title}</p>
                                <p className="text-sm text-muted-foreground">{exam.questions.length} questions</p>
                            </div>
                            <Button variant="outline" size="sm" className="mr-2" onClick={() => handleEdit(exam)}>
                                <Edit className="mr-2 h-4 w-4"/> Edit
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteExam(exam.id)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </Card>
                ))}
                {exams.length === 0 && (
                    <div className="text-center py-10 border-dashed border-2 rounded-lg">
                        <p className="text-muted-foreground">No exams created yet.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

const ExamSingleEditor = ({ exam, onSave, onBack }: {
    exam: Assessment;
    onSave: (exam: Assessment) => void;
    onBack: () => void;
}) => {
    const [editedExam, setEditedExam] = useState(exam);

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEditedExam(prev => ({ ...prev!, title: e.target.value }));
    };

    const handleAddQuestion = (type: AssessmentQuestion['type']) => {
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

        setEditedExam(produce(draft => {
            draft.questions.push(newQuestion);
        }));
    };

    const handleQuestionChange = (updatedQuestion: AssessmentQuestion) => {
        setEditedExam(produce(draft => {
            const questionIndex = draft.questions.findIndex(q => q.id === updatedQuestion.id);
            if(questionIndex !== -1) {
                draft.questions[questionIndex] = updatedQuestion;
            }
        }));
    };

    const handleDeleteQuestion = (questionId: string) => {
        setEditedExam(produce(draft => {
            draft.questions = draft.questions.filter(q => q.id !== questionId);
        }));
    };

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="flex-shrink-0 flex items-center justify-between">
                <Button variant="outline" onClick={onBack}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to List
                </Button>
                <div className="flex gap-2">
                    <Button variant="secondary" onClick={onBack}>Cancel</Button>
                    <Button onClick={() => onSave(editedExam)}>Save Exam</Button>
                </div>
            </div>
            <Card className="flex-grow flex flex-col">
                <CardHeader className="flex-shrink-0">
                    <Label htmlFor="exam-title" className="text-lg font-semibold">Exam Title</Label>
                    <Input 
                        id="exam-title"
                        value={editedExam.title}
                        onChange={handleTitleChange}
                        className="text-2xl font-bold font-heading h-auto p-2 border-0 shadow-none focus-visible:ring-1"
                    />
                </CardHeader>
                <CardContent className="flex-grow flex flex-col gap-4 overflow-hidden">
                    <ScrollArea>
                         <div className="space-y-4 pr-4">
                            {editedExam.questions.map(q => (
                                <QuestionEditor 
                                    key={q.id}
                                    question={q}
                                    onQuestionChange={handleQuestionChange}
                                    onDeleteQuestion={() => handleDeleteQuestion(q.id)}
                                />
                            ))}
                        </div>
                    </ScrollArea>
                    <div className="flex-shrink-0 pt-4">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="w-full">
                                    <PlusCircle className="mr-2 h-4 w-4" /> Add Question
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56">
                                {questionTypes.map(qt => {
                                    const Icon = qt.icon;
                                    return (
                                        <DropdownMenuItem key={qt.value} onClick={() => handleAddQuestion(qt.value)}>
                                            <Icon className="mr-2 h-4 w-4" />
                                            <span>{qt.label}</span>
                                        </DropdownMenuItem>
                                    )
                                })}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
