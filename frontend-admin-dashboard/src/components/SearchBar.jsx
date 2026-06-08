import {

    Search,

    Building2,

    RefreshCw

} from "lucide-react";

function SearchBar({

    patients,

    search,

    setSearch,

    department,

    setDepartment,

    onRefresh

}) {

    const departments = [

        ...new Set(

            patients.map(

                (patient) => patient.department

            )

        )

    ];

    return (

        <div className="dashboard-toolbar">

            <div className="search-box">

                <Search

                    size={18}

                    className="toolbar-icon"

                />

                <input

                    type="text"

                    placeholder="Search patient by name..."

                    value={search}

                    onChange={(e) =>

                        setSearch(e.target.value)

                    }

                />

            </div>

            <div className="department-box">

                <Building2

                    size={18}

                    className="toolbar-icon"

                />

                <select

                    value={department}

                    onChange={(e) =>

                        setDepartment(e.target.value)

                    }

                >

                    <option value="All">

                        All Departments

                    </option>

                    {

                        departments.map((dept) => (

                            <option

                                key={dept}

                                value={dept}

                            >

                                {dept}

                            </option>

                        ))

                    }

                </select>

            </div>

            <button

                className="refresh-btn"

                onClick={onRefresh}

            >

                <RefreshCw

                    size={18}

                />

                Refresh

            </button>

        </div>

    );

}

export default SearchBar;

