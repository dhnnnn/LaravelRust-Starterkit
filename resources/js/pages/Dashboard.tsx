import { Head } from '@inertiajs/react';
import { Form } from '@inertiajs/react';

interface Props {
    user: string;
    email: string;
}

export default function Dashboard({ user, email }: Props) {
    return (
        <>
            <Head title="Dashboard" />

            <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
                <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                    <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                            Starter Kit
                        </span>
                        <Form action="/logout" method="post">
                            {({ processing }) => (
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                                >
                                    Log out
                                </button>
                            )}
                        </Form>
                    </div>
                </header>

                <main className="mx-auto max-w-5xl px-6 py-10">
                    <div className="rounded-xl bg-white p-8 shadow-sm dark:bg-gray-900">
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Hello, {user} 👋
                        </h1>
                        <p className="mt-2 text-gray-500 dark:text-gray-400">
                            You are signed in as{' '}
                            <span className="font-medium text-gray-700 dark:text-gray-300">
                                {email}
                            </span>
                            .
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-3">
                            <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-800">
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Session driver
                                </p>
                                <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                                    database
                                </p>
                            </div>
                            <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-800">
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Queue
                                </p>
                                <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                                    npm run dev:queue
                                </p>
                            </div>
                            <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-800">
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Framework
                                </p>
                                <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                                    Laravel for Rust
                                </p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
