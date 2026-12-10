import InputError from '@/components/helpers/input-error';
import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { store, update } from '@/routes/muscle-groups';
import type { CatalogMuscleGroup } from '@/types/application/fitness/catalog';
import { lang } from '@erag/lang-sync-inertia/react';
import { Form } from '@inertiajs/react';
import { useModal } from '@inertiaui/modal-react';
import { Activity } from 'react';

type Props = { muscleGroup?: CatalogMuscleGroup | null };

export default function MuscleGroupRegistryForm({ muscleGroup }: Readonly<Props>) {
    const { __ } = lang();
    const modal = useModal();

    return (
        <Form<{ name: string; form?: string }> action={muscleGroup ? update(muscleGroup.id) : store()}>
            {({ errors, processing }) => (
                <FieldGroup>
                    <Field data-invalid={!!errors.name}>
                        <FieldLabel htmlFor="muscle-group-name">{__('muscle_group_pages.form.name')}</FieldLabel>
                        <Input
                            id="muscle-group-name"
                            name="name"
                            defaultValue={muscleGroup?.name ?? ''}
                            placeholder={__('muscle_group_pages.form.name_placeholder')}
                            required
                            maxLength={255}
                            aria-invalid={!!errors.name}
                        />
                        <InputError message={errors.name} />
                    </Field>

                    <InputError message={errors.form} role="alert" />

                    <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => void modal?.close()}>
                            {__('muscle_group_pages.form.cancel_action')}
                        </Button>
                        <Button data-test="save-muscle-group" type="submit" disabled={processing}>
                            <Activity mode={processing ? 'visible' : 'hidden'}>
                                <Spinner aria-hidden data-icon="inline-start" />
                            </Activity>
                            {__(`muscle_group_pages.form.${muscleGroup ? 'update_action' : 'create_action'}`)}
                        </Button>
                    </div>
                </FieldGroup>
            )}
        </Form>
    );
}
