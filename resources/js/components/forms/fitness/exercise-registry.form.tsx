import InputError from '@/components/helpers/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { store, update } from '@/routes/exercises';
import { create as createMuscleGroup } from '@/routes/muscle-groups';
import type { CatalogExercise, CatalogMuscleGroup } from '@/types/application/fitness/catalog';
import { lang } from '@erag/lang-sync-inertia/react';
import { useForm } from '@inertiajs/react';
import { ModalLink, useModal } from '@inertiaui/modal-react';
import { PlusIcon } from 'lucide-react';
import { Activity, type SubmitEvent, useState } from 'react';

type Props = { exercise?: CatalogExercise | null; muscleGroups: CatalogMuscleGroup[] };
type ExerciseData = { name: string; description: string; video_url: string; muscle_group_ids: number[] };

export default function ExerciseRegistryForm({ exercise, muscleGroups }: Readonly<Props>) {
    const { __ } = lang();
    const modal = useModal();
    const [groups, setGroups] = useState(muscleGroups);

    const form = useForm<ExerciseData>({
        name: exercise?.name ?? '',
        description: exercise?.description ?? '',
        video_url: exercise?.video_url ?? '',
        muscle_group_ids: exercise?.muscle_groups.map((group) => group.id) ?? [],
    });

    const errors: Record<string, string | undefined> = form.errors;
    const groupError =
        form.errors.muscle_group_ids ??
        Object.entries(errors).find(([field]) => field.startsWith('muscle_group_ids.'))?.[1];

    const submit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        form.submit(exercise ? update(exercise.id) : store());
    };

    return (
        <form onSubmit={submit}>
            <FieldGroup>
                <Field data-invalid={!!form.errors.name}>
                    <FieldLabel htmlFor="catalog-exercise-name">{__('exercise_pages.form.name')}</FieldLabel>
                    <Input
                        id="catalog-exercise-name"
                        value={form.data.name}
                        onChange={(event) => form.setData('name', event.target.value)}
                        placeholder={__('exercise_pages.form.name_placeholder')}
                        required
                        maxLength={255}
                        aria-invalid={!!form.errors.name}
                    />
                    <InputError message={form.errors.name} />
                </Field>

                <FieldSet>
                    <FieldLegend>{__('exercise_pages.form.muscle_groups')}</FieldLegend>
                    <FieldDescription>{__('exercise_pages.form.muscle_groups_hint')}</FieldDescription>
                    <FieldGroup className="grid gap-3 sm:grid-cols-2">
                        {groups.map((group) => (
                            <Field key={group.id} orientation="horizontal">
                                <Checkbox
                                    id={`catalog-group-${group.id}`}
                                    checked={form.data.muscle_group_ids.includes(group.id)}
                                    onCheckedChange={(checked) =>
                                        form.setData(
                                            'muscle_group_ids',
                                            checked
                                                ? [...form.data.muscle_group_ids, group.id]
                                                : form.data.muscle_group_ids.filter((id) => id !== group.id),
                                        )
                                    }
                                />
                                <FieldLabel htmlFor={`catalog-group-${group.id}`}>{group.name}</FieldLabel>
                            </Field>
                        ))}
                    </FieldGroup>
                    <InputError message={groupError} />

                    <Button
                        type="button"
                        variant="outline"
                        className="w-fit"
                        render={
                            <ModalLink<CatalogMuscleGroup>
                                href={createMuscleGroup().url}
                                onClose={({ result }) => {
                                    if (result) {
                                        setGroups((current) => [...current, result]);
                                        form.setData((data) => ({
                                            ...data,
                                            muscle_group_ids: [...data.muscle_group_ids, result.id],
                                        }));
                                    }
                                }}
                                as="button"
                            >
                                <PlusIcon aria-hidden data-icon="inline-start" />
                                {__('exercise_pages.form.create_muscle_group')}
                            </ModalLink>
                        }
                    />
                </FieldSet>
                <Field data-invalid={!!form.errors.description}>
                    <FieldLabel htmlFor="catalog-exercise-description">
                        {__('exercise_pages.form.description_field')}
                    </FieldLabel>
                    <Textarea
                        id="catalog-exercise-description"
                        value={form.data.description}
                        onChange={(event) => form.setData('description', event.target.value)}
                        aria-invalid={!!form.errors.description}
                    />
                    <InputError message={form.errors.description} />
                </Field>
                <Field data-invalid={!!form.errors.video_url}>
                    <FieldLabel htmlFor="catalog-exercise-video">{__('exercise_pages.form.video_url')}</FieldLabel>
                    <Input
                        id="catalog-exercise-video"
                        type="url"
                        value={form.data.video_url}
                        onChange={(event) => form.setData('video_url', event.target.value)}
                        aria-invalid={!!form.errors.video_url}
                    />
                    <InputError message={form.errors.video_url} />
                </Field>

                <InputError message={errors['form']} role="alert" />

                <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => void modal?.close()}>
                        {__('exercise_pages.form.cancel_action')}
                    </Button>
                    <Button data-test="save-exercise" type="submit" disabled={form.processing}>
                        <Activity mode={form.processing ? 'visible' : 'hidden'}>
                            <Spinner aria-hidden data-icon="inline-start" />
                        </Activity>
                        {__('exercise_pages.form.' + (exercise ? 'update_action' : 'create_action'))}
                    </Button>
                </div>
            </FieldGroup>
        </form>
    );
}
