import InputError from '@/components/helpers/input-error';
import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { store, update } from '@/routes/muscle-groups';
import type { CatalogMuscleGroup } from '@/types/application/fitness/catalog';
import { lang } from '@erag/lang-sync-inertia/react';
import { useForm } from '@inertiajs/react';
import { useModal } from '@inertiaui/modal-react';
import { Activity, type SubmitEvent } from 'react';

type Props = { muscleGroup?: CatalogMuscleGroup | null };

export default function MuscleGroupRegistryForm({ muscleGroup }: Readonly<Props>) {
    const { __ } = lang();
    const modal = useModal();
    const form = useForm({
        name: muscleGroup?.name ?? '',
    });

    const errors: Record<string, string | undefined> = form.errors;

    const submit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        form.submit(muscleGroup ? update(muscleGroup.id) : store());
    };

    return (
        <form onSubmit={submit}>
            <FieldGroup>
                <Field data-invalid={!!form.errors.name}>
                    <FieldLabel htmlFor="muscle-group-name">{__('muscle_group_pages.form.name')}</FieldLabel>
                    <Input
                        id="muscle-group-name"
                        value={form.data.name}
                        onChange={(event) => form.setData('name', event.target.value)}
                        placeholder={__('muscle_group_pages.form.name_placeholder')}
                        required
                        maxLength={255}
                        aria-invalid={!!form.errors.name}
                    />
                    <InputError message={form.errors.name} />
                </Field>

                <InputError message={errors['form']} role="alert" />

                <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={() => void modal?.close()}>
                        {__('muscle_group_pages.form.cancel_action')}
                    </Button>
                    <Button data-test="save-muscle-group" type="submit" disabled={form.processing}>
                        <Activity mode={form.processing ? 'visible' : 'hidden'}>
                            <Spinner aria-hidden data-icon="inline-start" />
                        </Activity>
                        {__('muscle_group_pages.form.' + (muscleGroup ? 'update_action' : 'create_action'))}
                    </Button>
                </div>
            </FieldGroup>
        </form>
    );
}
