define(['./Key'], function(Key) {
  /**
   *
   * @protected
   * @constructor
   */
  function MessageData() {
    /**
     * @type {string}
     */
    this.filename = undefined;

    /**
     * @type {Date}
     */
    this.date = undefined;

    /**
     * @type {string}
     */
    this.format = undefined;

    /**
     * Extracts the contents of the message as text.
     * @returns {string}
     * @since 2022.2
     */
    this.getText = function() { };

    /**
     * Creates a messsage with no signature, compression, or encryption.
     * @returns {Message}
     * @since 2022.2
     */
    this.toMessage = function() { };

    /**
     * Creates an encrypted message that is optionally signed.
     * @param {Object} options
     * @param {Key|Key[]} options.encryptionKeys One or more keys used to encrypt a message.
     * @param {Key|Key[]} options.signingKeys Zero or more keys used for signing.
     * @param {string} options.compressionAlgorithm The compression algorithm to use.
     * @returns {Message}
     * @throws {SuiteScriptError} MISSING_REQD_ARGUMENT If options or mandatory parameter are undefined.
     * @throws {SuiteScriptError} PGP_NO_ENCRYPTION_KEY_FOUND_IN_KEY_PARAM_1 No valid encryption (sub)key was found in one of the provided keys.
     * @throws {SuiteScriptError} PGP_NO_SIGNING_KEY_FOUND_IN_KEY_PARAM_1 No valid signing (sub)keys are found in the given key.
     * @since 2022.2
     */
    this.encrypt = function(options) { }
  }

  return new MessageData();
});
