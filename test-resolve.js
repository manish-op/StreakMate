try {
    console.log(require.resolve('expo'));
    console.log("Success resolving expo");
} catch (e) {
    console.error("Failed to resolve expo:", e.message);
}
