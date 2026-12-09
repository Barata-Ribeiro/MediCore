import ExerciseRegistryForm from '@/components/forms/fitness/exercise-registry.form';
import type { CatalogMuscleGroup } from '@/types/application/fitness/catalog';
import { lang } from '@erag/lang-sync-inertia/react';
import { Head } from '@inertiajs/react';
import { Modal } from '@inertiaui/modal-react';

type Props = {
    muscleGroups: CatalogMuscleGroup[];
};

export default function CreateExercise({ muscleGroups }: Readonly<Props>) {
    const { __ } = lang();

    return (
        <>
            <Head title={__('exercise_pages.form.title')}>
                <meta name="description" content={__('exercise_pages.form.description')} />
            </Head>

            <Modal
                title={__('exercise_pages.form.title')}
                description={__('exercise_pages.form.description')}
                scroll="inside"
            >
                <ExerciseRegistryForm muscleGroups={muscleGroups} />
            </Modal>
        </>
    );
}
