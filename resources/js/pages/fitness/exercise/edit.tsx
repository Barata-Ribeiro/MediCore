import ExerciseRegistryForm from '@/components/forms/fitness/exercise-registry.form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import type { CatalogExercise, CatalogMuscleGroup } from '@/types/application/fitness/catalog';
import { lang } from '@erag/lang-sync-inertia/react';
import { Head } from '@inertiajs/react';
import { Modal } from '@inertiaui/modal-react';
import { XIcon } from 'lucide-react';

type CloseActionType = {
    close: () => void;
};

type Props = {
    exercise: CatalogExercise;
    muscleGroups: CatalogMuscleGroup[];
};

export default function EditExercise({ exercise, muscleGroups }: Readonly<Props>) {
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
                {({ close }: Readonly<CloseActionType>) => (
                    <Card>
                        <CardContent>
                            <ExerciseRegistryForm exercise={exercise} muscleGroups={muscleGroups} closeAction={close} />
                        </CardContent>
                        <CardFooter>
                            <CardFooter>
                                <Button onClick={close} variant="secondary">
                                    <XIcon aria-hidden data-icon="inline-start" />
                                    {__('exercise_pages.form.cancel_action')}
                                </Button>
                            </CardFooter>
                        </CardFooter>
                    </Card>
                )}
            </Modal>
        </>
    );
}
