import {
    FileText,
    Files,
    FileCheck,
    Clock,
    Upload,
    Search,
    MessageSquareText,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const Dashboard = () => {

    const statistics = [
        {
            title: "Total Documents",
            value: "12",
            description: "Documents uploaded",
            icon: Files,
        },
        {
            title: "Pages Processed",
            value: "248",
            description: "Total PDF pages",
            icon: FileText,
        },
        {
            title: "Documents Analyzed",
            value: "8",
            description: "Successfully analyzed",
            icon: FileCheck,
        },
        {
            title: "Recent Activity",
            value: "5",
            description: "Activities this week",
            icon: Clock,
        },
    ];

    const recentDocuments = [
        {
            name: "DBMS Unit 1.pdf",
            type: "PDF Document",
            pages: 25,
            date: "Today",
        },
        {
            name: "Java Programming Notes.pdf",
            type: "PDF Document",
            pages: 42,
            date: "Yesterday",
        },
        {
            name: "Data Structures.pdf",
            type: "PDF Document",
            pages: 36,
            date: "2 days ago",
        },
    ];

    return (
        <div className="space-y-8">

            {/* Welcome Section */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Dashboard
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Welcome back! Manage and analyze your documents.
                    </p>
                </div>

                <Button className="gap-2">
                    <Upload size={18} />
                    Upload Document
                </Button>

            </div>

            {/* Statistics */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {statistics.map((item) => {

                    const Icon = item.icon;

                    return (
                        <div
                            key={item.title}
                            className="rounded-xl border bg-white p-6 shadow-sm"
                        >

                            <div className="flex items-center justify-between">

                                <p className="text-sm font-medium text-gray-500">
                                    {item.title}
                                </p>

                                <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                                    <Icon size={22} />
                                </div>

                            </div>

                            <h2 className="mt-5 text-3xl font-bold text-gray-900">
                                {item.value}
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                {item.description}
                            </p>

                        </div>
                    );

                })}

            </div>

            {/* Quick Actions */}
            <section>

                <h2 className="mb-4 text-xl font-semibold text-gray-900">
                    Quick Actions
                </h2>

                <div className="grid gap-4 md:grid-cols-3">

                    <button className="flex items-center gap-4 rounded-xl border bg-white p-5 text-left transition hover:border-blue-300 hover:shadow-sm">

                        <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                            <Upload size={24} />
                        </div>

                        <div>
                            <h3 className="font-semibold text-gray-900">
                                Upload PDF
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Add a new document
                            </p>
                        </div>

                    </button>

                    <button className="flex items-center gap-4 rounded-xl border bg-white p-5 text-left transition hover:border-blue-300 hover:shadow-sm">

                        <div className="rounded-lg bg-green-50 p-3 text-green-600">
                            <Search size={24} />
                        </div>

                        <div>
                            <h3 className="font-semibold text-gray-900">
                                Search Documents
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Find information quickly
                            </p>
                        </div>

                    </button>

                    <button className="flex items-center gap-4 rounded-xl border bg-white p-5 text-left transition hover:border-blue-300 hover:shadow-sm">

                        <div className="rounded-lg bg-purple-50 p-3 text-purple-600">
                            <MessageSquareText size={24} />
                        </div>

                        <div>
                            <h3 className="font-semibold text-gray-900">
                                Ask a Question
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Search your document content
                            </p>
                        </div>

                    </button>

                </div>

            </section>

            {/* Recent Documents */}
            <section>

                <div className="mb-4 flex items-center justify-between">

                    <h2 className="text-xl font-semibold text-gray-900">
                        Recent Documents
                    </h2>

                    <Button variant="outline">
                        View All
                    </Button>

                </div>

                <div className="overflow-hidden rounded-xl border bg-white">

                    {recentDocuments.map((document) => (

                        <div
                            key={document.name}
                            className="flex items-center justify-between border-b p-5 last:border-b-0 hover:bg-gray-50"
                        >

                            <div className="flex items-center gap-4">

                                <div className="rounded-lg bg-red-50 p-3 text-red-600">
                                    <FileText size={24} />
                                </div>

                                <div>
                                    <h3 className="font-medium text-gray-900">
                                        {document.name}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {document.type} · {document.pages} pages
                                    </p>
                                </div>

                            </div>

                            <p className="text-sm text-gray-500">
                                {document.date}
                            </p>

                        </div>

                    ))}

                </div>

            </section>

        </div>
    );
};

export default Dashboard;