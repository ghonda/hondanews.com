exports.up = (pgm) => {
    // Os valores existentes foram gravados em UTC, sem o fuso.
    ["used_at", "expires_at", "created_at", "updated_at"].forEach((column) => {
        pgm.alterColumn("user_activation_tokens", column, {
            type: "timestamptz",
            using: `${column} AT TIME ZONE 'UTC'`,
        });
    });

    ["created_at", "updated_at"].forEach((column) => {
        pgm.alterColumn("user_activation_tokens", column, {
            default: pgm.func("now()"),
        });
    });
};

exports.down = false;
