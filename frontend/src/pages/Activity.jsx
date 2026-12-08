import { Activity as ActivityIcon, Clock } from "lucide-react";

function Activity({ activities = [], connected }) {

    return (
        <div className="p-4">

            <div className="flex justify-between items-center mb-6">

                <div>
                    <h1 className="text-3xl font-bold">
                        Live Activity
                    </h1>

                    <p className="text-gray-500">
                        Campus Marketplace workspace updates
                    </p>
                </div>

                <span className={`px-3 py-1 rounded-full text-sm ${
                    connected
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                }`}>
                    {connected ? "Connected" : "Disconnected"}
                </span>

            </div>

            <div className="bg-white rounded-lg shadow p-5">

                <h2 className="text-xl font-semibold mb-5">
                    Recent Activities
                </h2>

                {activities.length === 0 && (
                    <p className="text-gray-500">
                        No activities available
                    </p>
                )}

                {activities.map((item) => (

                    <div
                        key={item.id}
                        className="flex items-center gap-4 border-b py-4"
                    >

                        <div className="bg-blue-100 p-3 rounded-full">
                            <ActivityIcon
                                size={20}
                                className="text-blue-600"
                            />
                        </div>

                        <div className="flex-1">

                            <p>
                                <span className="font-semibold">
                                    {item.name}
                                </span>{" "}
                                {item.action}
                            </p>

                            <p className="flex items-center gap-1 text-sm text-gray-500 mt-1">

                                <Clock size={13} />

                                {new Date(item.time).toLocaleString()}

                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Activity;