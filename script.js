
let device;
let server;
let characteristic;

const SERVICE_UUID =
"6e400001-b5a3-f393-e0a9-e50e24dcca9e";

const TX_UUID =
"6e400002-b5a3-f393-e0a9-e50e24dcca9e";

const RX_UUID =
"6e400003-b5a3-f393-e0a9-e50e24dcca9e";

async function connectBluetooth() {
    try {
        device = await navigator.bluetooth.requestDevice({
            filters: [{ services: [SERVICE_UUID] }]
        });

        server = await device.gatt.connect();

        const service =
            await server.getPrimaryService(SERVICE_UUID);

        characteristic =
            await service.getCharacteristic(TX_UUID);
            // Bluetooth Connected Status
            updateBluetoothStatus(true);

        document.getElementById("status").innerText =
            "Connected: " + device.name;

        device.addEventListener(
            "gattserverdisconnected", () => {
                document.getElementById("status").innerText =
                "Disconnected";
            }
        );

    } catch (error) {
        alert(error.message);
    }
}

async function sendCommand(command) {
    if (!characteristic || !device.gatt.connected) {
        alert("Connect ESP32 first!");
        return;
    }

    try {
        const encoder = new TextEncoder();

        await characteristic.writeValue(
            encoder.encode(command)
        );

    } catch (error) {
        alert(error.message);
    }
}

function disconnectBluetooth() {
    if (device && device.gatt.connected) {
        device.gatt.disconnect();
    }
    characteristic = null;

    updateBluetoothStatus(false);

}

function updateBluetoothStatus(isConnected) {

    const status = document.getElementById("status");

    if (isConnected) {

        status.innerText = "● Connected";
        status.className = "connected";

    } else {

        status.innerText = "● Disconnected";
        status.className = "disconnected";

    }
}
