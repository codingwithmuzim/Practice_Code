from collections import defaultdict
import json

# Dummy Payload
new_payload = {
    "accBillTrnMasId": 202,

    "details": [
        {
            "chargeName": "tebsdjhb",
            "accChargeMasterId": 1241,

            "rowData": [
                {
                    "srNo": 1,
                    "job_no": "MUM/003dsw07/IMP/24-25",
                    "job_id": 1934,
                    "rowAmount": 152
                },
                {
                    "srNo": 2,
                    "job_no": "MUM/00306/IMP/24-25",
                    "job_id": 19343,
                    "rowAmount": 152
                },
                {
                    "srNo": 3,
                    "job_no": "MUM/00258/IMP/24-25",
                    "job_id": 19283,
                    "rowAmount": 10
                }
            ]
        },

        {
            "chargeName": "Testincome",
            "accChargeMasterId": 1239,

            "rowData": [
                {
                    "srNo": 1,
                    "job_no": "MUM/00307/IMP/24-25",
                    "job_id": 19344,
                    "rowAmount": 4120
                },
                {
                    "srNo": 2,
                    "job_no": "MUM/00306/IMP/24-25",
                    "job_id": 19343,
                    "rowAmount": 120
                },
                {
                    "srNo": 3,
                    "job_no": "MUM/00258/IMP/24-25",
                    "job_id": 19283,
                    "rowAmount": 0
                }
            ]
        }
    ]
}

# Grouping Logic
job_map = defaultdict(lambda: {
    "JobId": None,
    "JobNo": None,
    "chargeData": []
})

for detail in new_payload["details"]:

    for row in detail.get("rowData", []):

        job_id = row["job_id"]
        job_no = row["job_no"]

        job_map[job_id]["JobId"] = job_id
        job_map[job_id]["JobNo"] = job_no

        job_map[job_id]["chargeData"].append({
            "accChargeMasterId": detail["accChargeMasterId"],
            "chargeName": detail["chargeName"],
            "chargeAmount": row["rowAmount"],
            "fromApi": False
        })

# Final Output
final_data = {
    "AccBillTrnMasId": new_payload.get("accBillTrnMasId", 0),
    "ChargeDetails": list(job_map.values()),
    "quotation": {},
    "jobs": list(job_map.keys()),
    "CostSheetId": []
}

# Pretty Print
print(json.dumps(final_data, indent=4))