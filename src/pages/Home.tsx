import { useState, useEffect } from "react";
import { getAllPrices } from "../hooks/pricingService";

function Pricing() {

    const [prices, setPrices] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Automatically load all prices on page load
    useEffect(() => {
        loadAllPrices();
    }, []);

    const loadAllPrices = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getAllPrices();

            const data = Array.isArray(response)
                ? response
                : response?.content || [];

            setPrices(data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to fetch prices"
            );
        } finally {
            setLoading(false);
        }
    };

    // Client-side filtering
    const filteredPrices = prices.filter(item =>
        Object.values(item).some(value =>
            String(value ?? "")
                .toLowerCase()
                .includes(searchText.toLowerCase())
        )
    );

    return (
        <div style={{ padding: "20px" }}>

            <h2>Product Pricing</h2>

            <input
                type="text"
                placeholder="Search prices..."
                value={searchText}
                onChange={(e) =>
                    setSearchText(e.target.value)
                }
                style={{
                    padding: "10px",
                    width: "350px",
                    marginBottom: "20px"
                }}
            />

            {loading && <p>Loading prices...</p>}

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            {!loading && !error && (
                <>
                    <p>Total Records: {filteredPrices.length}</p>

                    <table
                        border="1"
                        cellPadding="10"
                        style={{
                            width: "100%",
                            borderCollapse: "collapse"
                        }}
                    >
                        <thead>
                            <tr>
                                {prices.length > 0 &&
                                    Object.keys(prices[0]).map(key => (
                                        <th key={key}>{key}</th>
                                    ))
                                }
                            </tr>
                        </thead>

                        <tbody>
                            {filteredPrices.map((item, index) => (
                                <tr key={item.id ?? index}>
                                    {Object.keys(prices[0] || {}).map(key => (
                                        <td key={key}>
                                            {item[key] ?? "-"}
                                        </td>
                                    ))}
                                </tr>
                            ))}

                            {filteredPrices.length === 0 && (
                                <tr>
                                    <td colSpan={Object.keys(prices[0] || {}).length || 1}>
                                        No records found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </>
            )}

        </div>
    );
}

export default Pricing;
