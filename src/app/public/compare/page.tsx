import { CompareClient } from "@/components/public/compare-client";
import { projects } from "@/lib/data";

export default function ComparePage() {
    return (
        <div>
            <CompareClient allProjects={projects} />
        </div>
    );
}