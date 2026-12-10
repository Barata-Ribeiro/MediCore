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
import { Form } from '@inertiajs/react';
import { ModalLink, useModal } from '@inertiaui/modal-react';
import { PlusIcon } from 'lucide-react';
import { Activity, useState } from 'react';

type Props = { exercise?: CatalogExercise | null; muscleGroups: CatalogMuscleGroup[] };
type ExerciseFields = {
    name: string;
    description: string;
    video_url: string;
    muscle_group_ids?: string[];
    form?: string;
};

export default function ExerciseRegistryForm({ exercise, muscleGroups }: Readonly<Props>) {
    const { __ } = lang();
    const modal = useModal();
    const [groups, setGroups] = useState(() =>
        muscleGroups.map((group) => ({
            ...group,
            defaultChecked: exercise?.muscle_groups.some(({ id }) => id === group.id) ?? false,
        })),
    );

    return (
        <Form<ExerciseFields>
            action={exercise ? update(exercise.id) : store()}
            transform={(values) => ({ ...values, muscle_group_ids: (values.muscle_group_ids ?? []).map(Number) })}
        >
            {({ errors, processing }) => (
                <FieldGroup>
                    <Field data-invalid={!!errors.name}>
                        <FieldLabel htmlFor="catalog-exercise-name">{__('exercise_pages.form.name')}</FieldLabel>
                        <Input
                            id="catalog-exercise-name"
                            name="name"
                            defaultValue={exercise?.name ?? ''}
                            placeholder={__('exercise_pages.form.name_placeholder')}
                            required
                            maxLength={255}
                            aria-invalid={!!errors.name}
                        />
                        <InputError message={errors.name} />
                    </Field>

                    <FieldSet>
                        <FieldLegend>{__('exercise_pages.form.muscle_groups')}</FieldLegend>
                        <FieldDescription>{__('exercise_pages.form.muscle_groups_hint')}</FieldDescription>
                        <FieldGroup className="grid gap-3 sm:grid-cols-2">
                            {groups.map((group) => (
                                <Field key={group.id} orientation="horizontal">
                                    <Checkbox
                                        id={`catalog-group-${group.id}`}
                                        name="muscle_group_ids[]"
                                        value={String(group.id)}
                                        defaultChecked={group.defaultChecked}
                                    />
                                    <FieldLabel htmlFor={`catalog-group-${group.id}`}>{group.name}</FieldLabel>
                                </Field>
                            ))}
                        </FieldGroup>
                        <InputError
                            message={
                                errors.muscle_group_ids ??
                                Object.entries(errors).find(([field]) => field.startsWith('muscle_group_ids.'))?.[1]
                            }
                        />

                        <Button
                            type="button"
                            variant="outline"
                            className="w-fit"
                            render={
                                <ModalLink<CatalogMuscleGroup>
                                    href={createMuscleGroup().url}
                                    onClose={({ result }) => {
                                        if (result)
                                            setGroups((current) => [...current, { ...result, defaultChecked: true }]);
                                    }}
                                    as="button"
                                >
                                    <PlusIcon aria-hidden data-icon="inline-start" />
                                    {__('exercise_pages.form.create_muscle_group')}
                                </ModalLink>
                            }
                        />
                    </FieldSet>
                    <Field data-invalid={!!errors.description}>
                        <FieldLabel htmlFor="catalog-exercise-description">
                            {__('exercise_pages.form.description_field')}
                        </FieldLabel>
                        <Textarea
                            id="catalog-exercise-description"
                            name="description"
                            defaultValue={exercise?.description ?? ''}
                            aria-invalid={!!errors.description}
                        />
                        <InputError message={errors.description} />
                    </Field>
                    <Field data-invalid={!!errors.video_url}>
                        <FieldLabel htmlFor="catalog-exercise-video">{__('exercise_pages.form.video_url')}</FieldLabel>
                        <Input
                            id="catalog-exercise-video"
                            type="url"
                            name="video_url"
                            defaultValue={exercise?.video_url ?? ''}
                            aria-invalid={!!errors.video_url}
                        />
                        <InputError message={errors.video_url} />
                    </Field>

                    <InputError message={errors.form} role="alert" />

                    <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => void modal?.close()}>
                            {__('exercise_pages.form.cancel_action')}
                        </Button>
                        <Button data-test="save-exercise" type="submit" disabled={processing}>
                            <Activity mode={processing ? 'visible' : 'hidden'}>
                                <Spinner aria-hidden data-icon="inline-start" />
                            </Activity>
                            {__(`exercise_pages.form.${exercise ? 'update_action' : 'create_action'}`)}
                        </Button>
                    </div>
                </FieldGroup>
            )}
        </Form>
    );
}
