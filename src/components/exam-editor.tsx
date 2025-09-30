

'use client';

import React, { useState, useEffect, useRef } from 'react';
import type { Assessment, AssessmentQuestion } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { PlusCircle, GripVertical, CheckSquare, Type, Tally2, Combine, ListCollapse, MessageSquareQuote, Trash2, Video, VideoOff, ShieldAlert, DollarSign } from 'lucide-react';
import { produce } from 'immer';
import { DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/components/ui/use-toast';
import { courses } from '@/lib/data';

const questionTypes = [
    { value: 'multiple-choice', label: 'Multiple Choice', icon: CheckSquare },
    { value: 'true-false', label: 'True/False', icon: Tally2 },
    { value: 'short-answer', label: 'Short Answer', icon: Type },
    { value: 'essay', label: 'Essay', icon: Type },
    { value: 'matching', label: 'Matching', icon: Combine },
    { value: 'ordering', label: 'Ordering', icon: ListCollapse },
    { value: 'fill-in-the-blanks', label: 'Fill in the Blanks', icon: MessageSquareQuote },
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
        const baseQuestion = {
            id: question.id,
            question: question.question,
            points: question.points,
        };

        let newQuestion: AssessmentQuestion;

        switch (newType) {
            case 'multiple-choice':
                const defaultOptionId = `opt-${Date.now()}`;
                newQuestion = {
                    ...baseQuestion,
                    type: newType,
                    options: [{ id: defaultOptionId, text: 'Correct Answer' }],
                    correctOptionId: defaultOptionId,
                };
                break;
            case 'true-false':
                newQuestion = {
                    ...baseQuestion,
                    type: newType,
                    answer: true,
                };
                break;
            case 'short-answer':
            case 'essay':
            case 'matching':
            case 'ordering':
            case 'fill-in-the-blanks':
                 newQuestion = {
                    ...baseQuestion,
                    type: newType,
                };
                break;
            default:
                newQuestion = { ...question, type: newType };
        }
        onQuestionChange(newQuestion);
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
                            onValueChange={(val) => onQuestionChange(produce(question, draft => { if(draft.type === 'true-false') { draft.answer = val === 'true' } }))}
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
            case 'ordering':
            case 'fill-in-the-blanks':
                return <p className="text-sm text-muted-foreground italic">The interactive portion of this question type is a placeholder.</p>;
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

export function ExamEditor({ exam, onSave, onClose, allowStandalone = false }: {
    exam: Assessment | null;
    onSave: (exam: Assessment) => void;
    onClose: () => void;
    allowStandalone?: boolean;
}) {
    const [editedExam, setEditedExam] = useState<Assessment>(() => exam || {
        id: `exam-${Date.now()}`,
        title: 'New Untitled Exam',
        questions: [],
        proctored: false,
        courseId: 'standalone',
        status: 'upcoming',
        dueDate: 'Tomorrow',
        price: 0,
    });
    
    const { toast } = useToast();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

    useEffect(() => {
        if (!editedExam.proctored) {
            if (videoRef.current?.srcObject) {
                const mediaStream = videoRef.current.srcObject as MediaStream;
                mediaStream.getTracks().forEach(track => track.stop());
                videoRef.current.srcObject = null;
            }
            return;
        }

        let stream: MediaStream;
        const getCameraPermission = async () => {
             if (typeof window === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
                 setHasCameraPermission(false);
                 return;
            }
            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: true });
                setHasCameraPermission(true);
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (error) {
                console.error('Error accessing camera:', error);
                setHasCameraPermission(false);
                 toast({
                    variant: 'destructive',
                    title: 'Camera Access Denied',
                    description: 'Please enable camera permissions in your browser settings to use this app.',
                });
            }
        };

        getCameraPermission();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [editedExam.proctored, toast]);


    const handleFieldChange = <K extends keyof Assessment>(field: K, value: Assessment[K]) => {
         setEditedExam(prev => ({...prev, [field]: value}));
    }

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

        handleFieldChange('questions', [...editedExam.questions, newQuestion]);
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
        handleFieldChange('questions', editedExam.questions.filter(q => q.id !== questionId));
    };
    
    const handleSave = () => {
        if (!editedExam.title.trim()) {
            toast({
                variant: 'destructive',
                title: 'Required Fields Missing',
                description: 'Please enter an exam title before saving.',
            });
            return;
        }
        onSave(editedExam);
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex-shrink-0">
            </div>
            <div className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-6 py-4 overflow-hidden">
                <div className="lg:col-span-2 flex flex-col gap-4 overflow-hidden">
                    <Card>
                        <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <Label htmlFor="exam-title" className="text-base font-semibold">Exam Title</Label>
                                <Input
                                    id="exam-title"
                                    value={editedExam.title}
                                    onChange={(e) => handleFieldChange('title', e.target.value)}
                                    className="text-xl font-bold font-heading h-auto p-2"
                                />
                            </div>
                            {allowStandalone && (
                                <div className="space-y-1">
                                    <Label htmlFor="course-select" className="text-base font-semibold">Course</Label>
                                    <Select value={editedExam.courseId || 'standalone'} onValueChange={(v) => handleFieldChange('courseId', v)}>
                                        <SelectTrigger id="course-select" className="h-auto p-2.5">
                                            <SelectValue placeholder="Select a course..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="standalone">Standalone (No Course)</SelectItem>
                                            {courses.map(course => (
                                                <SelectItem key={course.id} value={course.id}>{course.title}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                    <Card className="flex-grow flex flex-col overflow-hidden">
                        <CardHeader>
                            <CardTitle>Questions</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow overflow-y-auto space-y-4 pr-3">
                            <ScrollArea className="h-full">
                                {editedExam.questions.map(q => (
                                    <QuestionEditor 
                                        key={q.id}
                                        question={q}
                                        onQuestionChange={handleQuestionChange}
                                        onDeleteQuestion={() => handleDeleteQuestion(q.id)}
                                    />
                                ))}
                                {editedExam.questions.length === 0 && <p className="text-muted-foreground text-center py-8">No questions yet. Add one below.</p>}
                            </ScrollArea>
                        </CardContent>
                        <CardFooter>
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
                        </CardFooter>
                    </Card>
                </div>
                <div className="lg:col-span-1 space-y-4 overflow-y-auto pr-1">
                    <ScrollArea className="h-full">
                        <div className="space-y-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Settings</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                     {allowStandalone && editedExam.courseId === 'standalone' && (
                                         <div className="space-y-2">
                                            <Label htmlFor="exam-price">Price (USD)</Label>
                                            <div className="relative">
                                                 <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                 <Input
                                                    id="exam-price"
                                                    type="number"
                                                    value={editedExam.price || ''}
                                                    onChange={(e) => handleFieldChange('price', parseFloat(e.target.value) || 0)}
                                                    placeholder="0.00"
                                                    className="pl-8"
                                                />
                                            </div>
                                            <p className="text-xs text-muted-foreground">Set to 0 or leave blank for a free exam.</p>
                                        </div>
                                     )}
                                    <div className="flex items-center justify-between rounded-lg border p-3">
                                        <div>
                                            <Label htmlFor="proctored-switch">Live Proctoring</Label>
                                            <p className="text-xs text-muted-foreground">Monitor student via webcam.</p>
                                        </div>
                                        <Switch
                                            id="proctored-switch"
                                            checked={editedExam.proctored}
                                            onCheckedChange={(checked) => handleFieldChange('proctored', checked)}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                            {editedExam.proctored && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Proctoring Preview</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="relative aspect-video bg-black rounded-lg overflow-hidden border">
                                            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                                            {hasCameraPermission === false && (
                                                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                                                    <Alert variant="destructive">
                                                        <VideoOff className="h-4 w-4" />
                                                        <AlertTitle>Camera Not Available</AlertTitle>
                                                        <AlertDescription>
                                                            Please grant camera permission in your browser.
                                                        </AlertDescription>
                                                    </Alert>
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            This is a preview of the proctoring feed. AI-based monitoring for suspicious activity would be active for the student.
                                        </p>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </ScrollArea>
                </div>
            </div>
            <DialogFooter className="border-t pt-4">
                <Button variant="secondary" onClick={onClose}>Cancel</Button>
                <Button onClick={handleSave}>Save Exam</Button>
            </DialogFooter>
        </div>
    )
}
