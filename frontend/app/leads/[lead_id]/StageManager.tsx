import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useToast } from 'shadcn-ui';
import { fetcher } from '@/lib/api';
import { Card, Label, Select, SelectTrigger, SelectContent, SelectItem, SelectValue, Textarea, Button, Badge, Toaster, Tooltip, TooltipTrigger, TooltipContent, Separator } from '@/components/ui';

const StageManager = ({ lead_id }) => {
    const toast = useToast();
    const { register, handleSubmit, formState: { errors, isSubmitting }, setValue } = useForm();
    const [currentStage, setCurrentStage] = useState('');
    const [loading, setLoading] = useState(true);
    const [stages, setStages] = useState([]);

    useEffect(() => {
        const fetchStages = async () => {
            try {
                const response = await fetcher('/api/v1/meta/lead-stages', { method: 'GET', credentials: 'include' });
                setStages(response.stages);
            } catch (error) {
                toast({ description: 'Network timeout. Retrying...', variant: 'warning' });
                setTimeout(fetchStages, 1000);
            }
        };
        fetchStages();
    }, []);

    useEffect(() => {
        const fetchLeadData = async () => {
            try {
                const response = await fetcher(`/api/v1/leads/${lead_id}/stage-history?page=1&limit=10`, { method: 'GET', credentials: 'include' });
                if (response.length > 0) {
                    setCurrentStage(response[0].to_stage);
                }
            } catch (error) {
                toast({ description: 'Network timeout. Retrying...', variant: 'warning' });
                setTimeout(fetchLeadData, 1000);
            }
        };
        fetchLeadData();
    }, [lead_id]);

    const onSubmit = async (data) => {
        const { change_note, to_stage, current_updated_at } = data;
        try {
            const response = await fetcher(`/api/v1/leads/${lead_id}/stage`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ to_stage, change_note, current_updated_at }),
                credentials: 'include'
            });
            toast({ description: `Stage updated to ${response.stage}`, variant: 'success' });
            setCurrentStage(response.stage);
        } catch (error) {
            let errorMessage = 'Unexpected server error. Please try again.';
            switch (error.code) {
                case 400:
                case 422:
                    errorMessage = 'Validation error. Please correct the form and try again.';
                    break;
                case 403:
                    errorMessage = 'You are not allowed to modify this lead.';
                    break;
                case 404:
                    errorMessage = 'Lead not found.';
                    break;
                case 409:
                    errorMessage = 'Invalid stage transition.';
                    break;
                case 429:
                    errorMessage = 'You are sending requests too quickly. Please wait and try again.';
                    break;
            }
            toast({ description: errorMessage, variant: 'error' });
        }
    };

    return (
        <Card>
            <CardHeader>
                <Badge>{currentStage}</Badge>
                <Tooltip>
                    <TooltipTrigger>
                        <span>Stages</span>
                    </TooltipTrigger>
                    <TooltipContent>
                        <span>Exploration → Booking → Closed</span>
                    </TooltipContent>
                </Tooltip>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Label htmlFor="newStage">New Stage</Label>
                    <Select {...register('to_stage', { required: true })} id="newStage">
                        <SelectTrigger>
                            <SelectValue placeholder="Select stage" />
                        </SelectTrigger>
                        <SelectContent>
                            {stages.map((stage) => (
                                <SelectItem key={stage} value={stage}>{stage}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {errors.to_stage && <p>Please select a valid stage</p>}
                    <Separator />
                    <Label htmlFor="change_note">Change note (optional)</Label>
                    <Textarea {...register('change_note')} id="change_note" placeholder="Reason or context for this change (max 250 chars)" />
                    <Button type="submit" disabled={loading || (currentStage === to_stage)}>
                        {isSubmitting ? 'Saving...' : 'Save'}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};

export default StageManager;