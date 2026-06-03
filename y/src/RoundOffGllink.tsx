export default function RoundOffGllink() {
    return (
        <div style={
            {
                "margin":"20px",
                "fontWeight":500,
                "padding":"20px",
            }
        }>
            <div>
                <label htmlFor="">Rounding Gain G/L:</label>
                <select name="" id="">
                    <option value="">Select Gl</option>
                    <option value="">Select Gl 1</option>
                    <option value="">Select Gl 2</option> </select>
            </div>
            <div>
                <label htmlFor="">Rounding Loss G/L:</label>
                <select name="" id="">
                    <option value="">Select Gl</option>
                    <option value="">Select Gl 1</option>
                    <option value="">Select Gl 2</option> </select>
            </div>
        </div>
    )
}