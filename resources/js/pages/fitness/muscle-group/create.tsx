import MuscleGroupRegistryForm from '@/components/forms/fitness/muscle-group-registry.form';
import { lang } from '@erag/lang-sync-inertia/react';
import { Head } from '@inertiajs/react';
import { Modal } from '@inertiaui/modal-react';

export default function CreateMuscleGroup() {
    const { __ } = lang();

    return (
        <>
            <Head title={__('muscle_group_pages.form.title')}>
                <meta name="description" content={__('muscle_group_pages.form.description')} />
            </Head>

            <Modal
                title={__('muscle_group_pages.form.title')}
                description={__('muscle_group_pages.form.description')}
                scroll="inside"
            >
                <MuscleGroupRegistryForm />
            </Modal>
        </>
    );
}
