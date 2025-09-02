define(['./Key', './Verification', './Config', './MessageData'], function(Key, Verification, Config, MessageData) {
  /**
   *
   * @protected
   * @constructor
   */
  function Message() {
    /**
     * @type {boolean}
     */
    this.type = undefined;

    /**
      * Converts a message to an ASCII armored format.
      * @returns {string}
      * @since 2022.2
      */
    this.asArmored = function() { };

    /**
     * Converts pgp.Message object to message data without any processing.
     * @returns {MessageData}
     * @throws {SuiteScriptError} PGP_EXPECTED_UNENCRYPTED_MESSAGE The message is encrypted.
     */
    this.toMessageData = function() { };

    /**
     * Decrypts a message and optionally verifies the signatures.
     * @param {Object} options
     * @param {Key|Key[]} options.decryptionKeys Uses one or more keys to attempt message decryption.
     * @param {Key|Key[]} options.verificationKeys Uses zero or more keys to attempt message signature verification.
     * @param {Verification} options.verification An empty pgp.Verification object.
     * @param {boolean} options.suppressVerificationErrors
     * @param {Config} options.config The configuration.
     * @returns {MessageData}
     * @throws {SuiteScriptError} MISSING_REQD_ARGUMENT If options or mandatory parameter are undefined.
     * @throws {SuiteScriptError} PGP_EXPECTED_ENCRYPTED_MESSAGE The message is not encrypted.
     * @throws {SuiteScriptError} PGP_NO_MATCHING_DECRYPTION_KEY_ANALYSIS_1 No matching decryption key was found.
     * @throws {SuiteScriptError} PGP_MESSAGE_IS_NOT_INTEGRITY_PROTECTED The message is not integrity protected.
     * @throws {SuiteScriptError} PGP_INTEGRITY_VERIFICATION_FAILED The message is corrupted.
     * @throws {SuiteScriptError} PGP_VERIFICATION_FAILED_NO_SIGNATURE The message is not signed, but verification keys were provided.
     * @throws {SuiteScriptError} PGP_VERIFICATION_FAILED_1 None of the signatures could be verified using the provided verification keys.
     * @since 2022.2
     */
    this.decrypt = function(options) { };
  }

  return new Message();
});
